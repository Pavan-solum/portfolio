import { profile } from "@/lib/data/profile";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

export function Education() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <SectionHeader eyebrow="Background" title="Education" />

        <div className="grid gap-4">
          {profile.education.map((item) => (
            <Card key={item.degree} hover className="sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    {item.period}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-foreground">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-accent">{item.institution}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
