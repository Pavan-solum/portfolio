import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { getProjectBySlug, getProjects } from "@/lib/projects";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const sections = [
    { label: "Problem", content: project.problem },
    { label: "Solution", content: project.solution },
    { label: "Impact", content: project.impact },
  ].filter((section) => section.content);

  return (
    <article>
      {project.image_url ? (
        <div className="relative h-56 w-full overflow-hidden border-b border-border/60 sm:h-72">
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
        </div>
      ) : null}

      <Container className="py-12 sm:py-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>

        <ScrollReveal>
          <div className="mt-8 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Case study
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              {project.long_description ?? project.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech_stack.map((tech) => (
            <Badge key={tech} variant="muted">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.github_url ? (
            <a href={project.github_url} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="sm">
                View source
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
          ) : null}
          {project.live_url ? (
            <a href={project.live_url} target="_blank" rel="noreferrer">
              <Button size="sm">
                Live demo
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
          ) : null}
        </div>

        {sections.length > 0 ? (
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {sections.map((section, index) => (
              <ScrollReveal key={section.label} delay={index * 0.08}>
                <Card className="h-full">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                    {section.label}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {section.content}
                  </p>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        ) : null}

        {project.highlights && project.highlights.length > 0 ? (
          <ScrollReveal className="mt-10">
            <Card>
              <h2 className="text-lg font-semibold text-foreground">Key features</h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </ScrollReveal>
        ) : null}
      </Container>
    </article>
  );
}
