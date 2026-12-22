import assert from "node:assert/strict";
import { redactString, redactObject, safeUrl } from "../src/redact.mjs";

const samples = [
  ["Contact user@example.com", "[EMAIL-REDACTED]"],
  ["Call 01012345678", "[PHONE-REDACTED]"],
  ["ID 12345678901234", "[ID-REDACTED]"],
  ["Bearer abc.def-123", "Bearer [REDACTED]"],
  ["NLB-SECRET_123", "[NLB-REDACTED]"]
];
for (const [input, expected] of samples) assert.ok(redactString(input).includes(expected), input);

const secret = { patient_name: "Synthetic Patient", nested: { phone_number: "01012345678" }, safe: "ok" };
const cleaned = redactObject(secret);
assert.equal(cleaned.patient_name, "[REDACTED]");
assert.equal(cleaned.nested.phone_number, "[REDACTED]");
assert.equal(cleaned.safe, "ok");

const circular = {};
circular.self = circular;
assert.equal(redactObject(circular).self, "[CIRCULAR]");

assert.equal(safeUrl("https://neurolife.cloud/path?token=secret#fragment"), "https://neurolife.cloud/path");
console.log("SECURITY_SMOKE_TESTS_OK");
