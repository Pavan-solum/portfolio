import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Education } from "@/components/home/education";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Skills } from "@/components/home/skills";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { profile } from "@/lib/data/profile";
import { getFeaturedProjects } from "@/lib/projects";

export default async function HomePage() {
  const featuredProjects = await getFeaturedProjects();

  return (
    <>
      <Hero />

      <section className="py-20 sm:py-24">
        <Container>
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow="Work"
              title="Selected projects"
              description="Enterprise SaaS and product work — migrations, UI systems, and measurable impact."
              className="mb-0"
            />
            <Link href="/projects" className="shrink-0">
              <Button variant="secondary">
                View all projects
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <ScrollReveal>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <section className="border-y border-border/60 bg-surface/40 py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <SectionHeader
              eyebrow="About"
              title="Frontend-focused engineer for enterprise products"
              className="mb-0"
            />
            <div className="rounded-3xl border border-border/80 bg-surface p-8 shadow-sm sm:p-10">
              <p className="text-base leading-8 text-muted">{profile.bio}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/70 bg-background p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    Location
                  </p>
                  <p className="mt-2 font-medium text-foreground">
                    {profile.location}
                  </p>
                </div>
                <div className="rounded-2xl border border-border/70 bg-background p-4">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    Focus
                  </p>
                  <p className="mt-2 font-medium text-foreground">
                    {profile.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ScrollReveal>
        <Skills />
      </ScrollReveal>
      <ScrollReveal delay={0.05}>
        <Experience />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <Education />
      </ScrollReveal>
    </>
  );
}
