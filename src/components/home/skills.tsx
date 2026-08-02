import { profile } from "@/lib/data/profile";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

export function Skills() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Skills"
          title="What I work with"
          description="Core frontend stack first — then UI systems, backend, and tooling from production work."
        />

        <Card className="mb-6 border-accent/20 bg-accent-soft/40">
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
            Primary skills
          </p>
          <div className="flex flex-wrap gap-2">
            {profile.coreSkills.map((skill) => (
              <Badge key={skill} variant="accent">
                {skill}
              </Badge>
            ))}
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          {profile.skillCategories.map((group) => (
            <Card key={group.category} hover>
              <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-muted">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill} variant="muted">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
