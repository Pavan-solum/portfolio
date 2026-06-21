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

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const accent = accentColors[index % accentColors.length];

  return (
    <Card hover className="group relative flex h-full flex-col overflow-hidden">
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${accent} to-transparent`}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-background text-accent">
          <Layers className="h-5 w-5" />
        </div>
        {project.featured ? <Badge>Featured</Badge> : null}
      </div>

      <div className="relative mt-5 flex-1">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
          Project {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
      </div>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {project.tech_stack.map((tech) => (
          <Badge key={tech} variant="muted">
            {tech}
          </Badge>
        ))}
      </div>

      {(project.github_url || project.live_url) && (
        <div className="relative mt-6 flex items-center gap-4 border-t border-border/70 pt-5">
          {project.github_url ? (
            <Link
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              Source
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
          {project.live_url ? (
            <Link
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              Live demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </div>
      )}
    </Card>
  );
}
