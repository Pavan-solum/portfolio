import { z } from "zod";
import { slugify } from "@/lib/slugify";

export const projectSchema = z.object({
  title: z.string().min(2),
  slug: z.string().optional(),
  description: z.string().min(10),
  long_description: z.string().optional(),
  tech_stack: z.array(z.string()).default([]),
  github_url: z.string().url().optional().or(z.literal("")),
  live_url: z.string().url().optional().or(z.literal("")),
  image_url: z.string().optional().or(z.literal("")),
  problem: z.string().optional(),
  solution: z.string().optional(),
  impact: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  featured: z.boolean().default(false),
  sort_order: z.number().default(0),
});

export function normalizeProjectInput(
  data: z.infer<typeof projectSchema>,
) {
  return {
    ...data,
    slug: data.slug || slugify(data.title),
    github_url: data.github_url || null,
    live_url: data.live_url || null,
    image_url: data.image_url || null,
    problem: data.problem || null,
    solution: data.solution || null,
    impact: data.impact || null,
    highlights: data.highlights ?? [],
  };
}
