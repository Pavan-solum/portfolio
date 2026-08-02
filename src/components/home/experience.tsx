import { profile } from "@/lib/data/profile";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

export function Experience() {
  return (
    <section className="border-y border-border/60 bg-surface/40 py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Career"
          title="Professional experience"
          description="3+ years building enterprise SaaS and full-stack web applications."
        />

        <div className="relative space-y-6">
          <div className="absolute bottom-0 left-[1.125rem] top-0 hidden w-px bg-border md:block" />

          {profile.experience.map((item, index) => (
            <div key={`${item.company}-${item.period}`} className="relative md:pl-12">
              <span className="absolute left-0 top-8 hidden h-9 w-9 items-center justify-center rounded-full border border-border bg-background font-mono text-xs font-medium text-accent md:flex">
                {String(index + 1).padStart(2, "0")}
              </span>

              <Card hover>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      {item.period}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-foreground">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-accent">{item.company}</p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
