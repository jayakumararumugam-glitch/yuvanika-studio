export function verifyAdminPasscode(request: Request): boolean {
  const expected = process.env.ADMIN_PASSCODE || "yuvanika-owner-2026";
  const provided = request.headers.get("x-admin-passcode") || "";
  return provided.length > 0 && provided === expected;
}
