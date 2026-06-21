import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

function getAdminSecret() {
  return process.env.ADMIN_SECRET ?? process.env.ADMIN_PASSWORD ?? "";
}

export function createAdminToken() {
  const secret = getAdminSecret();
  if (!secret) return null;

  return createHmac("sha256", secret).update("admin-authenticated").digest("hex");
}

export function verifyAdminToken(token: string) {
  const expected = createAdminToken();
  if (!expected || token.length !== expected.length) return false;

  try {
    return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return false;
  return verifyAdminToken(token);
}

export function getAdminCookieName() {
  return COOKIE_NAME;
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && getAdminSecret());
}
