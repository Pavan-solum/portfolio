import { NextResponse } from "next/server";
import { z } from "zod";
import { isAdminAuthenticated } from "@/lib/auth";
import { createProject, getProjects } from "@/lib/projects";
import { isSupabaseAdminConfigured } from "@/lib/supabase/admin";

const projectSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  long_description: z.string().optional(),
  tech_stack: z.array(z.string()).default([]),
  github_url: z.string().url().optional().or(z.literal("")),
  live_url: z.string().url().optional().or(z.literal("")),
  featured: z.boolean().default(false),
  sort_order: z.number().default(0),
});

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      { error: "Supabase admin is not configured" },
      { status: 503 },
    );
  }

  try {
    const body = await request.json();
    const parsed = projectSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid project data", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const project = await createProject({
      ...parsed.data,
      github_url: parsed.data.github_url || null,
      live_url: parsed.data.live_url || null,
    });

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
