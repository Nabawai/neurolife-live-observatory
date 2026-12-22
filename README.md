# NeuroLife Live Observatory

**Public Repository — Documentation and Sanitized Observability Only**

This repository is publicly accessible and is intended for reviewed, sanitized documentation and non-sensitive observability information related to the NeuroLife platform.

## Repository Purpose

NeuroLife is an AI-enabled neurosurgery and spine-care platform designed to support clinical, administrative, and patient-facing workflows.

This repository is intended for:
- Public project documentation.
- Sanitized architecture descriptions.
- Generic health-check and observability documentation.
- Synthetic test fixtures.
- Reviewed, non-sensitive development examples.

## Privacy and Security Rules

**Never publish patient information or confidential production data.**

The following must never be committed:
- Patient names, phone numbers, addresses, or file numbers.
- Medical histories, diagnoses, prescriptions, or clinical notes.
- Appointments, billing records, or financial information.
- Medical images, scans, DICOM files, or radiology reports.
- Photographs of handwritten medical sheets.
- OCR output containing patient information.
- Screenshots containing patient or account data.
- Passwords, API keys, tokens, cookies, or session information.
- Database dumps, private backups, or confidential configuration.
- Production logs containing personal or clinical information.

Use synthetic data only in public examples and tests.

## Clinical AI Safety

Clinical AI outputs must remain drafts until reviewed and approved by an authorized clinician.

This repository does not authorize:
- Autonomous diagnosis.
- Autonomous prescription or treatment decisions.
- Automatic approval of surgery.
- Automatic modification of patient medical records.
- Sending identifiable patient data to public AI services.

Clinical records and OCR processing must remain within appropriately protected NeuroLife systems.

## Architecture and Environments

The NeuroLife ecosystem includes:
- MAIN: `https://neurolife.cloud`
- BOT: `https://neurolifebot.neurolife.cloud`
- NODE_CLOUD: `https://node.neurolife.cloud`

Production deployments, credentials, patient records, and private operational configurations must remain in protected environments.

## Current Observatory Scope

The observatory currently supports repository validation, synthetic privacy smoke tests, JavaScript syntax checks, Deno lint, and explicitly configured metadata-only route checks.

Authenticated role sessions, screenshots, DOM capture, visual diffs, automated interactions, and OIDC exchange are disabled or not verified. The current route matrix does not establish that BOT or NODE_CLOUD is being monitored. See [ARCHITECTURE.md](ARCHITECTURE.md) for the verified capability boundaries.

A passing CI run validates repository checks only. It does not certify the availability, security, clinical correctness, or readiness of the NeuroLife production platform.

## Observability and Publishing

A sanitized `LIVE_STATUS.json` may be published only after explicit owner review.

It must not expose:
- Internal credentials or tokens.
- Private server paths.
- Patient or clinical data.
- Internal network details.
- Sensitive error traces.
- Private deployment identifiers.

Public status publishing remains disabled by default.

## Access and Governance

Public visibility does not mean production write access.

Production changes must follow the authorized private deployment and review process. Any proposed integration, automation, or external access must be reviewed for least-privilege permissions and data protection.

Short-lived, read-only identity access may be considered where supported, but must not be described as implemented or certified without verification.

## License and Contributions

Do not submit patient data, confidential information, credentials, or proprietary production files through public issues or pull requests.

Contributions should be limited to reviewed documentation, generic tooling, and synthetic test material.
