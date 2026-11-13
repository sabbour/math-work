#!/usr/bin/env python3
import argparse
import hashlib
import json
import os
import pickle
import sys
import unicodedata
from pathlib import Path

os.environ["CUDA_VISIBLE_DEVICES"] = "-1"
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"

MODEL_COMMIT = "2214779456a905964d764dc4921fb70aa0d0aab6"
CHECKPOINT_SHA256 = "46b18b13c3e3f9a45434d1ba70086e0ab6556456b6e3282b02bfb16ec4eed1ca"


def parse_args():
    root = Path(__file__).resolve().parent.parent
    content = root / "content" / "arabic"
    parser = argparse.ArgumentParser(
        description="Compare an Arabic bank with the pinned local Shakkelha model without changing it."
    )
    parser.add_argument("--input", type=Path, default=content / "arabic-bank-source.json")
    parser.add_argument("--exceptions", type=Path, default=content / "tashkeel-exceptions.json")
    parser.add_argument("--report", type=Path, default=content / "shakkelha-report.json")
    parser.add_argument("--constants", type=Path, required=True)
    parser.add_argument("--checkpoint", type=Path, required=True)
    return parser.parse_args()


def load_pickle(directory, name):
    with (directory / name).open("rb") as stream:
        return pickle.load(stream)


def digest(path):
    hasher = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            hasher.update(chunk)
    return hasher.hexdigest()


def text_fields(bank):
    for item in bank["items"]:
        prefix = item["id"]
        presentation = item["presentation"]
        for field in ("prompt", "explanation", "imageDescription"):
            if presentation.get(field):
                yield f"{prefix}.presentation.{field}", presentation[field]
        for choice in presentation["choices"]:
            yield (
                f"{prefix}.presentation.choices.{choice['id']}.text",
                choice["text"],
            )
    for passage in bank["passages"]:
        yield f"{passage['id']}.passage", passage["text"]
    for label in bank["uiLabels"]:
        yield f"label:{label['id']}", label["text"]


def locate_item(field_id):
    return None if field_id.startswith("label:") else field_id.split(".", 1)[0]


def legacy_explanation(item):
    presentation = item["presentation"]
    answer = next(
        choice["text"]
        for choice in presentation["choices"]
        if choice["id"] == presentation["correctChoiceId"]
    )
    if item["strand"] == "vocabulary":
        return f"تَدُلُّ هَذِهِ الْإِجَابَةُ عَلَى الْمَعْنَى الْمَطْلُوبِ: {answer}."
    if item["strand"] == "grammar":
        return f"تَتَفِقُ هَذِهِ الصِّيغَةُ مَعَ الْمَعْنَى الْمَطْلُوبِ: {answer}."
    if item["strand"] == "reading":
        return f"تُوَافِقُ هَذِهِ الْكَلِمَةُ أَوِ الْجُمْلَةُ الْمَعْنَى الْمَقْرُوءَ: {answer}."
    return "وَرَدَتْ هَذِهِ الْمَعْلُومَةُ فِي النَّصِّ."


def main():
    args = parse_args()
    checkpoint_hash = digest(args.checkpoint)
    if checkpoint_hash != CHECKPOINT_SHA256:
        raise ValueError(f"checkpoint SHA-256 mismatch: {checkpoint_hash}")
    input_hash = digest(args.input)
    bank = json.loads(args.input.read_text(encoding="utf-8"))
    exceptions = json.loads(args.exceptions.read_text(encoding="utf-8"))
    report_id = bank.get("model", {}).get("reportId")
    if not report_id:
        raise ValueError("the source bank must include a stable Shakkelha report ID")
    if bank.get("model", {}).get("commit") != MODEL_COMMIT:
        raise ValueError("the source bank model commit does not match this checker")
    if bank.get("model", {}).get("checkpointSha256") != checkpoint_hash:
        raise ValueError("the source bank checkpoint hash does not match this checker")

    mark_exceptions = {
        entry["fieldId"]: entry["reason"]
        for entry in exceptions.get("markExceptions", [])
        if entry.get("fieldId") and entry.get("reason")
    }
    standalone_exceptions = {
        entry["fieldId"]: entry["reason"]
        for entry in exceptions.get("standaloneChoiceExceptions", [])
        if entry.get("fieldId") and entry.get("reason")
    }
    if len(mark_exceptions) != len(exceptions.get("markExceptions", [])):
        raise ValueError("every mark exception needs a unique field ID and reason")
    if len(standalone_exceptions) != len(exceptions.get("standaloneChoiceExceptions", [])):
        raise ValueError("every standalone-choice exception needs a unique field ID and reason")
    default_keep_reason = exceptions.get("defaultKeepReason")
    source_fix_reasons = exceptions.get("sourceFixReasons", {})
    if not default_keep_reason:
        raise ValueError("the exceptions file must include a default keep reason")

    import numpy as np
    import tensorflow as tf
    import keras

    arabic_letters = load_pickle(args.constants, "ARABIC_LETTERS_LIST.pickle")
    diacritics = load_pickle(args.constants, "DIACRITICS_LIST.pickle")
    characters = load_pickle(args.constants, "RNN_BIG_CHARACTERS_MAPPING.pickle")
    reverse_classes = load_pickle(args.constants, "RNN_REV_CLASSES_MAPPING.pickle")
    tf.config.set_visible_devices([], "GPU")
    try:
        model = keras.models.load_model(str(args.checkpoint), compile=False)
    except Exception as first_error:
        try:
            model = tf.keras.models.load_model(str(args.checkpoint), compile=False)
        except Exception:
            raise first_error

    def remove_diacritics(text):
        return text.translate(str.maketrans("", "", "".join(diacritics)))

    def predict(line):
        line = unicodedata.normalize("NFC", line)
        base_text = remove_diacritics(line)
        encoded = [characters["<SOS>"]]
        for character in line:
            if character in diacritics:
                continue
            encoded.append(characters.get(character, characters["<UNK>"]))
        encoded.append(characters["<EOS>"])
        predictions = np.asarray(model.predict(np.array(encoded).reshape(1, -1), verbose=0)).squeeze()[1:]
        if predictions.ndim != 2 or predictions.shape[0] < len(base_text):
            raise ValueError("model returned fewer predictions than input characters")
        output = []
        for character, prediction in zip(base_text, predictions):
            output.append(character)
            if character in arabic_letters:
                mark = reverse_classes[int(np.argmax(prediction))]
                if "<" not in mark:
                    output.append(mark)
        predicted = unicodedata.normalize("NFC", "".join(output))
        if remove_diacritics(predicted) != base_text:
            raise ValueError("model prediction changed the unmarked input text")
        return predicted

    predicted_by_field = {}
    seen = set()
    for field_id, original in text_fields(bank):
        if field_id in seen:
            raise ValueError(f"duplicate text field ID: {field_id}")
        seen.add(field_id)
        predicted_by_field[field_id] = predict(original)

    source_fix_fields = {}
    for item in bank["items"]:
        field_id = f"{item['id']}.presentation.explanation"
        previous = legacy_explanation(item)
        current = item["presentation"]["explanation"]
        if current == previous:
            continue
        reason_key = "grammarExplanation" if item["strand"] == "grammar" else "specificExplanation"
        reason = source_fix_reasons.get(reason_key)
        if not reason:
            raise ValueError(f"missing source-fix reason for {field_id}")
        source_fix_fields[field_id] = {
            "original": previous,
            "corrected": current,
            "reason": reason,
        }

    differences = []
    for field_id, original in text_fields(bank):
        predicted = predicted_by_field[field_id]
        if predicted == unicodedata.normalize("NFC", original):
            continue
        source_fix = source_fix_fields.get(field_id)
        reason = None
        action = "source-fixed" if source_fix else "kept"
        if source_fix:
            reason = source_fix["reason"]
        else:
            reason = mark_exceptions.get(field_id) or standalone_exceptions.get(field_id) or default_keep_reason
        difference = {
            "itemId": locate_item(field_id),
            "recordId": field_id.split(".", 1)[0],
            "fieldId": field_id,
            "original": original,
            "predicted": predicted,
            "action": action,
            "reason": reason,
        }
        if source_fix:
            difference["sourceChange"] = source_fix
        differences.append(difference)

    unused_exceptions = sorted((set(mark_exceptions) | set(standalone_exceptions)) - seen)
    if unused_exceptions:
        raise ValueError(f"exceptions reference unknown fields: {', '.join(unused_exceptions[:5])}")
    for record in [*bank["items"], *bank["passages"]]:
        if record["review"].get("checkState") != "auto-checked":
            raise ValueError(f"record {record['id']} is not marked auto-checked")
        if record["review"].get("shakkelhaReportId") != report_id:
            raise ValueError(f"record {record['id']} has a different Shakkelha report ID")

    source_fixed_count = sum(entry["action"] == "source-fixed" for entry in differences)
    kept_count = sum(entry["action"] == "kept" for entry in differences)
    report = {
        "reportId": report_id,
        "model": {"name": "Shakkelha RNN big avg_20", "commit": MODEL_COMMIT},
        "checkpointSha256": checkpoint_hash,
        "inputSha256": input_hash,
        "totals": {
            "fieldsChecked": len(seen),
            "flagged": len(differences),
            "sourceFixed": source_fixed_count,
            "kept": kept_count,
        },
        "differences": differences,
    }
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
        newline="\n",
    )
    print(json.dumps({"reportId": report_id, **report["totals"], "report": str(args.report)}, ensure_ascii=False))


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"Shakkelha check failed: {exc}", file=sys.stderr)
        raise
