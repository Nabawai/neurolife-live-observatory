# Architecture and Verified Capability Boundaries

## Purpose

The NeuroLife Live Observatory is a **read-only, metadata-oriented monitoring project**. It is separate from the NeuroLife production application and is not a deployment or clinical workflow executor.

## Current execution flow

```text
GitHub Actions (manual, pull request, and main-branch push)
       |
       +--> Configuration validation
       +--> Synthetic privacy smoke tests
       +--> JavaScript syntax checks
       +--> Deno lint
       |
       `--> Optional, explicitly configured observatory audit
                |
                +--> Public route navigation metadata
                +--> HTTP status, duration, console/page errors
                +--> Request failure and HTTP error metadata
                +--> Viewport width/overflow metadata
                +--> Control-plane HTTP status metadata only
                |
                `--> Sanitized report artifacts (when audit is explicitly run)
```

## Capabilities currently enabled

- Configuration validation for approved routes, control operations, and viewports.
- Synthetic privacy smoke tests for redaction helpers.
- JavaScript syntax checks and Deno lint.
- Browser navigation checks against explicitly classified public routes.
- Metadata-only reporting: HTTP status, timing, error counts, and viewport overflow.
- Control-plane requests use HTTPS NeuroLife host allowlisting and reject redirects.
- Control-plane response bodies are not persisted by the metadata capture routine.
- Public status publishing is disabled unless explicitly enabled by an owner-reviewed configuration.

## Capabilities intentionally disabled or not verified

The following must **not** be represented as active capabilities:

- Authenticated owner, doctor, secretary, accountant, or patient session capture.
- Screenshots, DOM text capture, visual regression images, or visual diff.
- Automated route interactions.
- OIDC exchange, ephemeral NLB issuance, signature validation, or anti-replay.
- BOT and NODE_CLOUD live checks in the current public route matrix.
- Any clinical OCR, DICOM interpretation, diagnosis, treatment, or patient-record write.

The role-capture module returns `available: false` with reason `DISABLED_PRIVACY_HARDENING`. The audit reports interactions and authenticated role sessions as disabled. The OIDC sequence is a possible future design only; documentation does not prove an implementation.

## Data handling rules

- Never capture authenticated or patient-facing pages.
- Never persist screenshots, DOM text, response bodies, cookies, tokens, or session state.
- Treat all runtime artifacts as sensitive until reviewed.
- Use synthetic data only in tests.
- Redaction is defense in depth, not a guarantee that arbitrary clinical text is safe to publish.

## Production boundary

The Observatory does not deploy, mutate, arm, commit, apply, delete, collect payments, or write patient records. It does not replace or bypass the authorized production change process:

`Private GitOps → Pull Bridge → Prove → Owner Policy → Apply → Fresh Verify → REG907`.

Passing repository CI validates the observatory code and its synthetic checks only. It does **not** certify NeuroLife production availability, security, clinical correctness, or feature readiness.

## Environments

The wider NeuroLife ecosystem includes:

- MAIN: `https://neurolife.cloud`
- BOT: `https://neurolifebot.neurolife.cloud`
- NODE_CLOUD: `https://node.neurolife.cloud`

The current observatory route matrix checks only the routes explicitly configured there. Do not infer that all three environments are monitored merely because they are listed here.
