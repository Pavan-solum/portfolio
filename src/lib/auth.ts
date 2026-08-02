import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export function getAdminEmail() {
  return process.env.ADMIN_EMAIL?.toLowerCase().trim() ?? "";
}

export function isSupabaseAuthAdminConfigured() {
  return Boolean(isSupabaseConfigured() && getAdminEmail());
}

export async function isAdminAuthenticated() {
  if (!isSupabaseConfigured()) {
    return legacyPasswordAuth();
  }

  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const adminEmail = getAdminEmail();
    if (user && adminEmail && user.email?.toLowerCase() === adminEmail) {
      return true;
    }

    return legacyPasswordAuth();
  } catch {
    return legacyPasswordAuth();
  }
}

async function legacyPasswordAuth() {
  const { cookies } = await import("next/headers");
  const { verifyAdminToken, getAdminCookieName } = await import("@/lib/legacy-auth");
  const cookieStore = await cookies();
  const token = cookieStore.get(getAdminCookieName())?.value;
  if (!token) return false;
  return verifyAdminToken(token);
}

export function isAdminConfigured() {
  return (
    isSupabaseAuthAdminConfigured() ||
    Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET)
  );
}
