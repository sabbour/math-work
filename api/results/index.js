"use strict";

// Saves a copy of one finished check, so a link can show it without the profile code.
// A saved copy cannot be changed.
const crypto = require("crypto");
const { mathResult, cogatResult, arabicResult } = require("../shared/validation");

const ID = /^[a-f0-9]{32}$/;
const MAX_BYTES = 512 * 1024;
const isObject = value => Boolean(value) && typeof value === "object" && !Array.isArray(value);

function blobStore() {
  const { BlobServiceClient } = require("@azure/storage-blob");
  const container = BlobServiceClient.fromConnectionString(process.env.MATH_STORAGE).getContainerClient("profiles");
  const blob = id => container.getBlockBlobClient(`shares/${id}.json`);
  return {
    async read(id) {
      try {
        const response = await blob(id).download();
        const chunks = [];
        for await (const chunk of response.readableStreamBody) chunks.push(chunk);
        return Buffer.concat(chunks).toString("utf8");
      } catch (error) {
        if (error.statusCode === 404) return null;
        throw error;
      }
    },
    // Returns false when the id is already used.
    async create(id, text) {
      try {
        await blob(id).upload(text, Buffer.byteLength(text), {
          blobHTTPHeaders: { blobContentType: "application/json" },
          conditions: { ifNoneMatch: "*" }
        });
        return true;
      } catch (error) {
        if (error.statusCode === 409 || error.statusCode === 412) return false;
        throw error;
      }
    }
  };
}

// Only the parts that the result page shows.
function clean(body) {
  if (!isObject(body) || !isObject(body.result)
    || (body.app !== "arabic" && !isObject(body.result.summary))) return null;
  const result = body.result;
  if (body.app === "math") {
    const grade = body.grade;
    const summary = result.summary;
    if (!Number.isInteger(grade) || grade < 1 || grade > 6) return null;
    if (!mathResult(result) || summary.grade !== grade) return null;
    return { app: "math", grade, result: { summary, answers: result.answers, units: Array.isArray(result.units) ? result.units : null } };
  }
  if (body.app === "cogat") {
    const parts = result.parts;
    if (!cogatResult(result)) return null;
    return { app: "cogat", result: { id: String(result.id || ""), level: result.level, battery: String(result.battery || ""), parts, summary: result.summary } };
  }
  if (body.app === "arabic") {
    if (!arabicResult(result)) return null;
    return { app: "arabic", result };
  }
  return null;
}

async function handle(req, store) {
  const json = (status, body) => ({ status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(body) });
  const method = String(req.method || "").toUpperCase();
  const id = String((req.params && req.params.id) || "");
  if (method === "GET") {
    if (!ID.test(id)) return json(404, { error: "No result has this link." });
    const text = await store.read(id);
    return text ? json(200, JSON.parse(text)) : json(404, { error: "No result has this link." });
  }
  if (method !== "POST" || id) return json(405, { error: "Not allowed." });
  const raw = typeof req.rawBody === "string" ? req.rawBody : req.body ? JSON.stringify(req.body) : "";
  if (Buffer.byteLength(raw) > MAX_BYTES) return json(413, { error: "Too much data." });
  let body;
  try {
    body = JSON.parse(raw || "{}");
  } catch {
    return json(400, { error: "The data is not valid." });
  }
  const snapshot = clean(body);
  if (!snapshot) return json(400, { error: "The data is not valid." });
  const text = JSON.stringify(snapshot);
  for (let attempt = 0; attempt < 3; attempt++) {
    const next = crypto.randomBytes(16).toString("hex");
    if (await store.create(next, text)) return json(201, { id: next });
  }
  return json(503, { error: "Try again." });
}

module.exports = async function (context, req) {
  try {
    context.res = await handle(req, blobStore());
  } catch (error) {
    context.log.error(error);
    context.res = { status: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Could not reach saved results." }) };
  }
};
module.exports.handle = handle;
