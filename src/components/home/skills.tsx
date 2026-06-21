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
          eyebrow="Expertise"
          title="Technical skills"
          description="A toolkit shaped by production work across frontend, backend, and cloud."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {profile.skillCategories.map((group, index) => (
            <Card
              key={group.category}
              hover
              className={index === 0 || index === 3 ? "md:col-span-2" : undefined}
            >
              <h3 className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-accent">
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
