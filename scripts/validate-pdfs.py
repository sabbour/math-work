from collections import Counter
from datetime import datetime
from pathlib import Path
from pypdf import PdfReader
import json
import re
import subprocess

root = Path(__file__).resolve().parent.parent
catalog = json.loads(subprocess.check_output([
    "node", "-e",
    "console.log(JSON.stringify(require('./curriculum.js').profiles))"
], cwd=root, text=True, encoding="utf-8"))
id_pattern = re.compile(r"\b(?:MOU|LAI)-(?:S\d{2}-[CAF]\d{2}|U\d{2}-S\d-Q\d{2}|R\d{2})\b")


def normalize(text):
    return " ".join(text.replace("\u2013", "-").replace("\u2014", "-").split())


def questions(session):
    return session["core"] + session["additional"] + session["fastFacts"]


now = datetime.now()
protected_value = str(int(f"{now.day:02d}{now.month:02d}{str(now.year)[-2:]}") * 20)
results = []
for profile_id, data in catalog.items():
    prefix = "laila-math-foundations" if profile_id == "laila" else "math-foundations"
    mixed = [q for s in data["sessions"] for q in questions(s)]
    packets = [("", mixed + data["repairs"])]
    packets += [(f"week-{week:02d}", [q for s in data["sessions"] if s["week"] == week for q in questions(s)]
                 + [q for i, q in enumerate(data["repairs"]) if i % 12 == week - 1]) for week in range(1, 13)]
    packets += [(f"unit-{unit:02d}", [q for s in data["unitSessions"] if s["unit"] == unit for q in questions(s)])
                for unit in range(1, 9)]
    for packet, expected in packets:
        expected_ids = [q["id"] for q in expected]
        by_id = {q["id"]: q for q in expected}
        for edition in ("student", "parent-key"):
            path = root / "print-packets" / f"{prefix}-{packet}-{edition}.pdf" if packet else root / f"{prefix}-{edition}.pdf"
            reader = PdfReader(str(path))
            pages = [page.extract_text() or "" for page in reader.pages]
            text = "\n".join(pages)
            normalized = normalize(text)
            ids = id_pattern.findall(text)
            assert Counter(ids) == Counter(expected_ids), f"{path.name}: missing, unexpected, or duplicate question IDs"
            assert (ids == expected_ids if packet else ids[:720] == expected_ids[:720]), f"{path.name}: question order"
            for q in expected:
                assert normalize(q["prompt"]) in normalized, f"{path.name}: missing prompt {q['id']}"
                page_text = normalize(next(page for page in pages if q["id"] in page))
                for choice in q.get("choices", []):
                    assert normalize(choice["label"]) in page_text, f"{path.name}: missing choice {q['id']} {choice['value']}"
                if q.get("visual"):
                    labels = re.findall(r"<text\b[^>]*>([^<]+)</text>", q["visual"]["svg"])
                    for label in labels:
                        assert normalize(label) in page_text, f"{path.name}: missing diagram label {q['id']}: {label}"
            for index, (page, page_text) in enumerate(zip(reader.pages, pages), 1):
                assert len(page_text.strip()) >= 10, f"{path.name}: blank page {index}"
                assert (round(float(page.mediabox.width)), round(float(page.mediabox.height))) == (612, 792), f"{path.name}: page size"
                page_ids = id_pattern.findall(page_text)
                if page_ids:
                    assert "Grade " in page_text, f"{path.name}: missing grade label"
                    limit = 8 if edition == "student" and all(by_id[i].get("factPractice") for i in page_ids) else 4
                    assert len(page_ids) <= limit, f"{path.name}: crowded page {index}"
                    if edition == "student" and any(by_id[i].get("manual") for i in page_ids):
                        assert len(page_ids) == 1, f"{path.name}: explanation needs its own page"
            lower = text.lower()
            if edition == "student":
                for forbidden in ("parent answer key", "worked solution:", "answer:", "common error:", "next practice:", "acceptable answers:"):
                    assert forbidden not in lower, f"{path.name}: answer leakage ({forbidden})"
                assert lower.count("writing space") == len(expected), f"{path.name}: missing writing space"
            else:
                for label in ("answer:", "acceptable answers:", "worked solution:", "common error:", "next practice:"):
                    assert lower.count(label) == len(expected), f"{path.name}: missing {label}"
            assert protected_value not in text, f"{path.name}: protected access data"
            assert not re.search(r"\bGrade [123]\b" if profile_id == "moustafa" else r"\bGrade [345]\b|\bKindergarten\b", text), f"{path.name}: unassigned grade"
            results.append({"file": path.name, "pages": len(pages), "questions": len(ids)})

assert len(results) == 84
print(json.dumps({
    "pdfs": len(results), "total_pages": sum(item["pages"] for item in results),
    "question_prompts_and_choices": "all aligned", "diagram_labels": "all present",
    "answer_leakage": "none", "blank_pages": 0, "page_size": "US Letter",
    "files": results,
}, indent=2))
