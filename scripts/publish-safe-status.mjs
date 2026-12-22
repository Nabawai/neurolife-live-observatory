import process from "node:process";
// Publishing is intentionally disabled by default. Enable only after owner review.
if (process.env.PUBLIC_DISCOVERY_ENABLED !== "true") {
  console.log("PUBLIC_STATUS_SKIP: explicit owner opt-in is required");
  process.exit(0);
}

throw new Error(
  "PUBLIC_STATUS_BLOCKED: publishing requires a separately reviewed destination allowlist and data-release approval"
);
