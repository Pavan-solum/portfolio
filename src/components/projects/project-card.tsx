import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import type { Project } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const accentColors = [
  "from-indigo-500/10 to-violet-500/10",
  "from-sky-500/10 to-cyan-500/10",
  "from-fuchsia-500/10 to-pink-500/10",
];

function impactLine(project: Project) {
  if (project.impact) {
    const first = project.impact.split(/[.!]/)[0]?.trim();
    if (first && first.length <= 110) return first;
    return project.impact.slice(0, 100).trim() + "…";
  }
  return project.highlights?.[0] ?? null;
}

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const accent = accentColors[index % accentColors.length];
  const impact = impactLine(project);
  const techPreview = project.tech_stack.slice(0, 4);

  return (
    <Card hover className="group relative flex h-full flex-col overflow-hidden p-0">
      {project.image_url ? (
        <div className="relative h-40 w-full overflow-hidden border-b border-border/60">
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ) : (
        <div
          className={`relative h-40 w-full bg-gradient-to-br ${accent} border-b border-border/60`}
        />
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background text-accent">
            <Layers className="h-4 w-4" />
          </div>
          {project.featured ? <Badge>Featured</Badge> : null}
        </div>

        <div className="mt-4 flex-1">
          <h3 className="text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-xl">
            <Link href={`/projects/${project.slug}`}>{project.title}</Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {project.description}
          </p>
          {impact ? (
            <p className="mt-3 border-l-2 border-accent/40 pl-3 text-sm font-medium leading-snug text-foreground/90">
              {impact}
            </p>
          ) : null}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {techPreview.map((tech) => (
            <Badge key={tech} variant="muted">
              {tech}
            </Badge>
          ))}
          {project.tech_stack.length > 4 ? (
            <Badge variant="muted">+{project.tech_stack.length - 4}</Badge>
          ) : null}
        </div>

        <div className="mt-5 flex items-center gap-4 border-t border-border/70 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent"
          >
            Case study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          {project.github_url ? (
            <Link
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              Source
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
