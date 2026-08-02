import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { normalizeProjectInput, projectSchema } from "@/lib/project-schema";
import { createProject, getProjects } from "@/lib/projects";
import { isSupabaseAdminConfigured } from "@/lib/supabase/admin";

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

    const project = await createProject(normalizeProjectInput(parsed.data));
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
