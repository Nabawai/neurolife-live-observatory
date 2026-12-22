import fs from "node:fs/promises";
import path from "node:path";
import { redactObject, redactString } from "./redact.mjs";

async function tryJson(text) {
  try { return JSON.parse(text); } catch { return null; }
}

function validateConnectUrl(raw) {
  const url = new URL(raw);
  const allowedHost = url.hostname === "neurolife.cloud" || url.hostname.endsWith(".neurolife.cloud");
  if (url.protocol !== "https:" || !allowedHost || url.username || url.password) {
    throw new Error("NL_CONNECT_URL must be an HTTPS NeuroLife host without embedded credentials");
  }
  url.search = "";
  url.hash = "";
  return url;
}

export async function captureControlPlane({ connectUrl, entries, outputDir }) {
  const results = [];
  if (!connectUrl) {
    return { available: false, reason: "NL_CONNECT_URL_NOT_CONFIGURED", results };
  }

  let base;
  try {
    base = validateConnectUrl(connectUrl);
  } catch (error) {
    return { available: false, reason: redactString(error.message), results };
  }

  await fs.mkdir(outputDir, { recursive: true });

  for (const entry of entries) {
    const suffix = String(entry.suffix || "");
    if (!suffix.startsWith("?") || suffix.startsWith("?//") || suffix.includes("#")) {
      results.push({ id: entry.id, ok: false, status: 0, error: "INVALID_CONFIGURED_SUFFIX" });
      continue;
    }
    const url = new URL(base);
    url.search = suffix.slice(1);
    const started = Date.now();
    let status = 0;
    let ok = false;
    let bodyOut = null;
    let error = "";

    try {
      const response = await fetch(url, {
        redirect: "error",
        signal: AbortSignal.timeout(10000),
        headers: {
          "accept": "application/json",
          "user-agent": "NeuroLife-GitHub-Observatory/24.0"
        }
      });
      status = response.status;
      const text = await response.text();
      const parsed = text.length <= 262144 ? await tryJson(text) : null;
      bodyOut = parsed
        ? redactObject(parsed)
        : { content_omitted: true, response_bytes: Buffer.byteLength(text), reason: "NON_JSON_OR_OVERSIZED" };
      ok = response.ok;
    } catch (e) {
      error = redactString(e?.message || String(e));
    }

    const result = {
      id: entry.id,
      ok,
      status,
      duration_ms: Date.now() - started,
      error
    };
    results.push(result);

    await fs.writeFile(
      path.join(outputDir, `${String(entry.id).replace(/[^a-zA-Z0-9_-]/g, "_")}.json`),
      JSON.stringify({ ...result, body: bodyOut }, null, 2)
    );
  }

  return {
    available: true,
    ok: results.every(r => r.ok),
    results
  };
}
