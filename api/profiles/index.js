"use strict";

// Saves each profile and its results online under a short code, so a link opens them on any device.
const crypto = require("crypto");
const { profileData } = require("../shared/validation");

// No 0, O, 1, I, or L, so codes are easy to read and type.
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const CODE = /^[A-Z0-9]{6}$/;
const MAX_BYTES = 4 * 1024 * 1024;

function newCode() {
  return [...crypto.randomBytes(6)].map(byte => LETTERS[byte % LETTERS.length]).join("");
}

function cleanName(name) {
  return String(name || "").trim().replace(/\s+/g, " ").slice(0, 40);
}

function blobStore() {
  const { BlobServiceClient } = require("@azure/storage-blob");
  const container = BlobServiceClient.fromConnectionString(process.env.MATH_STORAGE).getContainerClient("profiles");
  const blob = code => container.getBlockBlobClient(`${code}.json`);
  return {
    async read(code) {
      try {
        const response = await blob(code).download();
        const chunks = [];
        for await (const chunk of response.readableStreamBody) chunks.push(chunk);
        return { text: Buffer.concat(chunks).toString("utf8"), etag: response.etag };
      } catch (error) {
        if (error.statusCode === 404) return null;
        throw error;
      }
    },
    // Returns the new etag, or null when the code is taken (create) or the file changed (update).
    async write(code, text, etag) {
      try {
        const result = await blob(code).upload(text, Buffer.byteLength(text), {
          blobHTTPHeaders: { blobContentType: "application/json" },
          conditions: etag ? { ifMatch: etag } : { ifNoneMatch: "*" }
        });
        return result.etag;
      } catch (error) {
        if (error.statusCode === 409 || error.statusCode === 412) return null;
        throw error;
      }
    }
  };
}

async function handle(req, store) {
  const json = (status, body) => ({ status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }, body: JSON.stringify(body) });
  const method = String(req.method || "").toUpperCase();
  const code = String((req.params && req.params.code) || "").toUpperCase();
  const raw = typeof req.rawBody === "string" ? req.rawBody : req.body ? JSON.stringify(req.body) : "";
  if (Buffer.byteLength(raw) > MAX_BYTES) return json(413, { error: "Too much data." });
  let body = {};
  if (method !== "GET") {
    try {
      body = JSON.parse(raw || "{}");
    } catch {
      return json(400, { error: "The data is not valid." });
    }
    if (!body || !profileData(body.data) || (body.name !== undefined && (typeof body.name !== "string" || body.name.length > 40))) {
      return json(400, { error: "The data is not valid." });
    }
  }

  if (method === "POST" && !code) {
    const name = cleanName(body.name);
    if (!name) return json(400, { error: "A name is required." });
    for (let attempt = 0; attempt < 5; attempt++) {
      const next = newCode();
      const etag = await store.write(next, JSON.stringify({ name, data: body.data }), null);
      if (etag) return json(201, { code: next, name, etag });
    }
    return json(503, { error: "Try again." });
  }
  if (!CODE.test(code)) return json(404, { error: "No profile has this code." });
  if (method === "GET") {
    const saved = await store.read(code);
    if (!saved) return json(404, { error: "No profile has this code." });
    const profile = JSON.parse(saved.text);
    return json(200, { code, name: profile.name, data: profile.data, etag: saved.etag });
  }
  if (method === "PUT") {
    const etag = req.headers && (req.headers["if-match"] || req.headers["If-Match"]);
    if (!etag) return json(428, { error: "The saved version is required." });
    const saved = await store.read(code);
    if (!saved) return json(404, { error: "No profile has this code." });
    const name = cleanName(body.name) || JSON.parse(saved.text).name;
    const next = await store.write(code, JSON.stringify({ name, data: body.data }), etag);
    return next ? json(200, { code, name, etag: next }) : json(412, { error: "Another device saved first." });
  }
  return json(405, { error: "Not allowed." });
}

module.exports = async function (context, req) {
  try {
    context.res = await handle(req, blobStore());
  } catch (error) {
    context.log.error(error);
    context.res = { status: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Could not reach saved profiles." }) };
  }
};
module.exports.handle = handle;
module.exports.LETTERS = LETTERS;
