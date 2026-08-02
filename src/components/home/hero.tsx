"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const stats = [
  { value: "3+", label: "Years experience" },
  { value: "30%", label: "Vue 2 → 3 migration share" },
  { value: "20+", label: "Components migrated" },
  { value: "7", label: "Products shipped" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 flex flex-wrap items-center gap-3"
            >
              <Badge variant="accent">Open to opportunities</Badge>
              <span className="text-sm font-medium text-foreground">
                {profile.title}
              </span>
              <span className="text-muted">·</span>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="h-3.5 w-3.5" />
                {profile.location}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-3 text-lg font-medium text-accent sm:text-xl"
            >
              {profile.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8"
            >
              {profile.tagline} Focused on migrations, reusable components, and
              measurable performance gains.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {profile.coreSkills.slice(0, 6).map((skill) => (
                <Badge key={skill} variant="muted">
                  {skill}
                </Badge>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Link href="/projects">
                <Button size="lg">
                  View projects
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href={profile.resumeUrl} download>
                <Button variant="secondary" size="lg">
                  <Download className="h-4 w-4" />
                  Resume
                </Button>
              </a>
              <Link href="/contact">
                <Button variant="ghost" size="lg">
                  Contact
                </Button>
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            <div className="rounded-3xl border border-border/80 bg-surface p-6 shadow-xl shadow-accent/5 sm:p-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Impact
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.3 + index * 0.06 }}
                    className="rounded-2xl border border-border/70 bg-background p-4"
                  >
                    <p className="text-2xl font-semibold tracking-tight text-foreground">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted sm:text-sm">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-accent-soft p-4">
                <p className="text-sm font-medium text-foreground">
                  Currently at Solum Technologies
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  SaaS · SSP · EPS — Vue 3 Composition API, Vite, and production
                  UI features.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
