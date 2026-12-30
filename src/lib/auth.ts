export function verifyAdminPasscode(request: Request): boolean {
  const expected = process.env.ADMIN_PASSCODE || "yuvanika-owner-2026";
  const providedHeader = request.headers.get("x-admin-passcode") || "";
  
  // Check cookie header for session token support
  const cookieHeader = request.headers.get("cookie") || "";
  const matchCookie = cookieHeader.split(";").some((c) => {
    const [key, val] = c.trim().split("=");
    return key === "yuvanika_admin_session" && val === expected;
  });

  return (providedHeader.length > 0 && providedHeader === expected) || matchCookie;
}

