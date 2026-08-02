import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminEmail, isSupabaseAuthAdminConfigured } from "@/lib/auth";
import { createAdminToken, getAdminCookieName } from "@/lib/legacy-auth";
import { createClient } from "@/lib/supabase/server";

const loginSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 400 });
    }

    if (isSupabaseAuthAdminConfigured() && parsed.data.email) {
      const supabase = await createClient();
      const adminEmail = getAdminEmail();

      const { data, error } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });

      if (error || !data.user) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }

      if (data.user.email?.toLowerCase() !== adminEmail) {
        await supabase.auth.signOut();
        return NextResponse.json({ error: "Unauthorized admin account" }, { status: 403 });
      }

      return NextResponse.json({ success: true, method: "supabase" });
    }

    if (parsed.data.password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = createAdminToken();
    if (!token) {
      return NextResponse.json({ error: "Auth misconfigured" }, { status: 500 });
    }

    const response = NextResponse.json({ success: true, method: "legacy" });
    response.cookies.set(getAdminCookieName(), token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
