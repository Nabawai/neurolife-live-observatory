# Security Policy

This repository is public and MUST contain documentation, synthetic fixtures, and reviewed non-sensitive observability code only.

Never commit or publish:
- Patient identifiers, names, phone numbers, addresses, file numbers, or contact details.
- Medical histories, diagnoses, prescriptions, clinical notes, appointments, billing, or insurance data.
- Medical images, DICOM files, radiology reports, handwritten sheets, OCR output, or screenshots containing patient information.
- Passwords, API keys, tokens, cookies, session material, private keys, signing/HMAC material, or production credentials.
- Database dumps, private backups, internal network details, or production logs containing sensitive information.

Use synthetic data only. Treat every observability artifact as sensitive until it has passed an explicit review. Redaction is defense in depth, not a guarantee that arbitrary clinical data is safe to publish.

## Runtime and production safety

The Observatory is intended to be read-only. It must not invoke mutation, Arm, Commit, Apply, delete, payment, patient-write, or privileged administrative actions.

Do not run live production audits or publish status artifacts from a workflow until the target routes, credentials, data handling, and output destinations have been reviewed by an authorized owner.

Clinical AI outputs remain drafts pending review by an authorized clinician. This repository does not authorize autonomous diagnosis, treatment, prescription, surgery approval, or modification of patient records.

## GitHub Actions and identity

- Use least-privilege workflow permissions. Read-only workflows must declare `contents: read`.
- Do not store long-lived production credentials in repository files.
- If GitHub OIDC is used, the NeuroLife exchange endpoint must independently verify issuer, signature, audience, repository, ref, workflow identity, expiration, and replay protection.
- OIDC must issue only short-lived, read-only access and must never grant Apply/Arm/Commit/write permissions.
- Never log OIDC tokens, exchanged credentials, cookies, or authorization headers.

Documentation of an OIDC contract is not proof that the exchange endpoint is implemented or verified.

## Reporting vulnerabilities

Do not report vulnerabilities with patient data, credentials, or exploit payloads in public issues. Share a minimal, sanitized description through an owner-approved private channel.
