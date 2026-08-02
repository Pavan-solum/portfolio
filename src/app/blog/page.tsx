import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { getBlogPosts } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Blog"
        description="Notes on frontend development, Vue.js migrations, and building reusable UI."
      />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {posts.map((post, index) => (
              <ScrollReveal key={post.slug} delay={index * 0.08}>
                <Card hover className="flex h-full flex-col">
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <Calendar className="h-4 w-4" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  <h2 className="mt-4 text-xl font-semibold text-foreground">
                    <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {post.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags?.map((tag) => (
                      <Badge key={tag} variant="muted">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent"
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
