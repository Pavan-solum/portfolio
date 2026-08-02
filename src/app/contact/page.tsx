import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { profile } from "@/lib/data/profile";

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
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something together"
        description="Open to full-time roles and collaborations. Reach out via email, phone, or the form below."
      />

      <section className="py-16 sm:py-20">
        <Container>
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
                  I typically respond within 1–2 business days. You can also
                  email me directly at{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium text-accent hover:underline"
                  >
                    {profile.email}
                  </a>
                  .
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
