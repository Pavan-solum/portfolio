import { isSupabaseConfigured } from "@/lib/supabase/server";

export async function GET() {
  return Response.json({
    supabase: isSupabaseConfigured(),
    admin: Boolean(
      process.env.ADMIN_PASSWORD && process.env.ADMIN_SECRET,
    ),
  });
}
