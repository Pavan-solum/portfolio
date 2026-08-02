import { seedProjects } from "@/lib/data/projects";
import { slugify } from "@/lib/slugify";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { Project } from "@/types";

function mapProject(row: Record<string, unknown>): Project {
  const title = String(row.title);
  return {
    id: String(row.id),
    slug: row.slug ? String(row.slug) : slugify(title),
    title,
    description: String(row.description),
    long_description: row.long_description ? String(row.long_description) : null,
    tech_stack: Array.isArray(row.tech_stack)
      ? row.tech_stack.map(String)
      : [],
    github_url: row.github_url ? String(row.github_url) : null,
    live_url: row.live_url ? String(row.live_url) : null,
    image_url: row.image_url ? String(row.image_url) : null,
    problem: row.problem ? String(row.problem) : null,
    solution: row.solution ? String(row.solution) : null,
    impact: row.impact ? String(row.impact) : null,
    highlights: Array.isArray(row.highlights)
      ? row.highlights.map(String)
      : [],
    featured: Boolean(row.featured),
    sort_order: Number(row.sort_order ?? 0),
    created_at: row.created_at ? String(row.created_at) : undefined,
  };
}

export async function getProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    return seedProjects;
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error || !data?.length) {
      return seedProjects;
    }

    return data.map(mapProject);
  } catch {
    return seedProjects;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((project) => project.featured).slice(0, 3);
}

export async function getProjectById(id: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.id === id) ?? null;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await getProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}

export async function createProject(
  project: Omit<Project, "id" | "created_at">,
): Promise<Project> {
  const admin = createAdminClient();
  if (!admin) {
    throw new Error("Supabase admin is not configured");
  }

  const { data, error } = await admin
    .from("projects")
    .insert({
      ...project,
      slug: project.slug || slugify(project.title),
    })
    .select("*")
    .single();

  if (error) throw error;
  return mapProject(data);
}

export async function updateProject(
  id: string,
  project: Partial<Omit<Project, "id" | "created_at">>,
): Promise<Project> {
  const admin = createAdminClient();
  if (!admin) {
    throw new Error("Supabase admin is not configured");
  }

  const { data, error } = await admin
    .from("projects")
    .update(project)
    .eq("id", id)
    .select("*")
    .single();

  if (error) throw error;
  return mapProject(data);
}

export async function deleteProject(id: string): Promise<void> {
  const admin = createAdminClient();
  if (!admin) {
    throw new Error("Supabase admin is not configured");
  }

  const { error } = await admin.from("projects").delete().eq("id", id);
  if (error) throw error;
}
