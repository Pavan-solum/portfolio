import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getAdminCookieName } from "@/lib/legacy-auth";

export async function POST() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // Ignore if Supabase not configured
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(getAdminCookieName(), "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
