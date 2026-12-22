import fs from "node:fs/promises";

const routeCfg = JSON.parse(await fs.readFile("config/routes.json", "utf8"));
const vpCfg = JSON.parse(await fs.readFile("config/viewports.json", "utf8"));
const privacyCfg = JSON.parse(await fs.readFile("config/privacy.json", "utf8"));

if (!Array.isArray(routeCfg.routes) || !routeCfg.routes.length) throw new Error("routes.json has no routes");
if (!Array.isArray(vpCfg.viewports) || !vpCfg.viewports.length) throw new Error("viewports.json has no viewports");
if (!Array.isArray(privacyCfg.redact_selectors)) throw new Error("privacy.json missing redact_selectors");

const ids = new Set();
const allowedControlOps = new Set([
  "discover", "update_action_center", "status", "autonomous_scheduler_status",
  "native_current_truth", "developer_handoff", "runtime_truth", "reg907_guard",
  "updater_status", "full_health", "pull_bridge_status"
]);

for (const r of routeCfg.routes) {
  if (!r.id || !r.kind) throw new Error("route missing id/kind");
  if (ids.has(r.id)) throw new Error("duplicate route id");
  ids.add(r.id);
  if (r.kind !== "public" && r.kind !== "control") throw new Error("unsupported route kind");
  if (r.kind === "public") {
    if (!r.url) throw new Error("public route " + r.id + " missing url");
    const u = new URL(r.url);
    const allowedHost = u.hostname === "neurolife.cloud" || u.hostname.endsWith(".neurolife.cloud");
    if (u.protocol !== "https:" || !allowedHost || u.username || u.password || u.search || u.hash) {
      throw new Error("public route " + r.id + " is outside approved HTTPS host/path policy");
    }
    if (r.public_safe !== true) throw new Error("public route " + r.id + " must be explicitly classified");
  }
  if (r.kind === "control") {
    if (!r.suffix || !r.suffix.startsWith("?")) throw new Error("control route " + r.id + " missing suffix");
    const q = new URLSearchParams(r.suffix.slice(1));
    const format = q.get("view") || q.get("format");
    if (!allowedControlOps.has(q.get("op")) || (format !== "html" && format !== "json")) {
      throw new Error("control route " + r.id + " uses unapproved operation/format");
    }
  }
}

for (const r of routeCfg.control_json || []) {
  const q = new URLSearchParams(String(r.suffix || "").replace(/^\?/, ""));
  if (!allowedControlOps.has(q.get("op")) || q.get("format") !== "json") {
    throw new Error("control JSON entry " + r.id + " uses unapproved operation/format");
  }
}

console.log("CONFIG_OK");
