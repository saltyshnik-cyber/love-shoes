// Сессия админки: cookie с SHA-256 от «соль + ADMIN_PASSWORD». Работает и на edge (middleware).
export const ADMIN_COOKIE = "ls_admin";

export async function adminToken(password) {
  const data = new TextEncoder().encode(`love-shoes-admin:${password || ""}`);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function isAdminAuthorized(request) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const cookie = request.cookies?.get(ADMIN_COOKIE)?.value;
  if (!cookie) return false;
  return cookie === (await adminToken(password));
}
