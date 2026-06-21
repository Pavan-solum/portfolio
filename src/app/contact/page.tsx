import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { profile } from "@/lib/data/profile";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export const metadata = {
  title: "Contact",
};

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    icon: MapPin,
    label: "Location",
    value: profile.location,
  },
];

export default function ContactPage() {
  const supabaseReady = isSupabaseConfigured();

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to full-time roles and collaborations. Reach out via email, phone, or the form below."
      />

      <section className="py-16 sm:py-20">
        <Container>
          {!supabaseReady ? (
            <Card className="mb-8 border-amber-500/30 bg-amber-500/5 p-6">
              <h2 className="text-lg font-semibold text-foreground">
                Contact form setup required
              </h2>
              <p className="mt-2 text-sm text-muted">
                Add your Supabase keys to{" "}
                <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs">
                  .env.local
                </code>{" "}
                and restart the dev server.
              </p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted">
                <li>
                  Create a free project at{" "}
                  <a
                    href="https://supabase.com/dashboard"
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-accent hover:underline"
                  >
                    supabase.com/dashboard
                  </a>
                </li>
                <li>
                  Open <strong>SQL Editor</strong> and run{" "}
                  <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs">
                    supabase/schema.sql
                  </code>
                </li>
                <li>
                  Copy <strong>Project URL</strong>, <strong>anon key</strong>,
                  and <strong>service_role key</strong> from Settings → API
                </li>
                <li>
                  Paste them into{" "}
                  <code className="rounded bg-background px-1.5 py-0.5 font-mono text-xs">
                    .env.local
                  </code>{" "}
                  and run <code className="font-mono text-xs">npm run dev</code>{" "}
                  again
                </li>
              </ol>
            </Card>
          ) : null}

          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-4">
              {contactMethods.map((method) => (
                <Card key={method.label} hover className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                      <method.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                        {method.label}
                      </p>
                      {method.href ? (
                        <a
                          href={method.href}
                          className="mt-1 block text-base font-medium text-foreground transition-colors hover:text-accent"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-base font-medium text-foreground">
                          {method.value}
                        </p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="p-6 sm:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-foreground">
                  Send a message
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {supabaseReady
                    ? "I typically respond within 1–2 business days."
                    : "Form will work after Supabase is configured."}
                </p>
              </div>
              <ContactForm />
            </Card>
          </div>
        </Container>
      </section>
    </>
  );
}
