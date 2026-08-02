import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPageViewStats, recordPageView } from "@/lib/analytics";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { getContactSubmissions } from "@/lib/contacts";
import { getProjects } from "@/lib/projects";
import { isSupabaseConfigured } from "@/lib/supabase/server";

const trackSchema = z.object({
  path: z.string().min(1).max(200),
  referrer: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = rateLimit(`analytics:${ip}`, 30, 60_000);

  if (!limit.success) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ success: true, tracked: false });
  }

  try {
    const body = await request.json();
    const parsed = trackSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data" }, { status: 400 });
    }

    await recordPageView(parsed.data.path, parsed.data.referrer);
    return NextResponse.json({ success: true, tracked: true });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [pageViews, projects, contacts] = await Promise.all([
    getPageViewStats(),
    getProjects(),
    getContactSubmissions(),
  ]);

  return NextResponse.json({
    pageViews,
    contactCount: contacts.length,
    projectCount: projects.length,
  });
}
