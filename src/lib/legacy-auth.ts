import { createHmac, timingSafeEqual } from "crypto";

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

export function getAdminCookieName() {
  return COOKIE_NAME;
}
