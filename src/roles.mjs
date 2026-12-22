// Authenticated role capture is intentionally disabled.
// Screenshot and DOM artifacts can expose patient data; metadata-only public
// route checks remain the supported observatory mode.
export function captureOptionalRoleSessions() {
  return {
    available: false,
    configured_roles: [],
    results: [],
    reason: "DISABLED_PRIVACY_HARDENING"
  };
}
