import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";

const stats = [
  { value: "2.5+", label: "Years experience" },
  { value: "20+", label: "Vue components migrated" },
  { value: "30%", label: "Faster data loading" },
  { value: "3", label: "Key products shipped" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <Container className="py-20 sm:py-28 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="animate-fade-up mb-6 flex flex-wrap items-center gap-3">
              <Badge variant="accent">Open to opportunities</Badge>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Building polished interfaces &{" "}
              <span className="bg-gradient-to-r from-accent to-violet-400 bg-clip-text text-transparent">
                reliable full-stack products
              </span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 max-w-2xl text-lg leading-8 text-muted">
              I&apos;m <span className="font-medium text-foreground">{profile.name}</span>
              , a {profile.title.toLowerCase()} specializing in Vue.js, React,
              and Node.js — with a focus on performance, reusable components, and
              clean UX.
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap gap-3">
              <Link href="/projects">
                <Button size="lg">
                  View my work
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href={profile.resumeUrl} download>
                <Button variant="secondary" size="lg">
                  <Download className="h-4 w-4" />
                  Download resume
                </Button>
              </a>
            </div>
          </div>

          <div className="animate-fade-up-delay-2">
            <div className="rounded-3xl border border-border/80 bg-surface p-6 shadow-xl shadow-accent/5 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                At a glance
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border/70 bg-background p-4"
                  >
                    <p className="text-2xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-accent-soft p-4">
                <p className="text-sm font-medium text-foreground">
                  Currently at Vince Software
                </p>
                <p className="mt-1 text-sm text-muted">
                  Migrating Vue 2 → 3, optimizing state management, and building
                  AWS-backed features.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
