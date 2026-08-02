import Link from "next/link";
import { Code2, Link2, Mail } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { Container } from "@/components/ui/container";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
  { href: profile.resumeUrl, label: "Resume" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border/60 bg-surface/50">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-lg font-semibold text-foreground">{profile.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {profile.title} crafting thoughtful interfaces and scalable web
              applications from Bangalore, India.
            </p>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Navigation
            </p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Connect
            </p>
            <div className="flex items-center gap-3">
              <Link
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-all hover:border-accent/30 hover:bg-accent-soft hover:text-accent"
                aria-label="GitHub"
              >
                <Code2 className="h-4 w-4" />
              </Link>
              <Link
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-all hover:border-accent/30 hover:bg-accent-soft hover:text-accent"
                aria-label="LinkedIn"
              >
                <Link2 className="h-4 w-4" />
              </Link>
              <Link
                href={`mailto:${profile.email}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-all hover:border-accent/30 hover:bg-accent-soft hover:text-accent"
                aria-label="Email"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">{profile.email}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border/60 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="font-mono text-xs">Built with Next.js & TypeScript</p>
        </div>
      </Container>
    </footer>
  );
}
