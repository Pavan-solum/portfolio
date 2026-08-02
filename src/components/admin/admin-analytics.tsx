"use client";

import type { AnalyticsSummary } from "@/types";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function AdminAnalytics({
  initialData,
}: {
  initialData: AnalyticsSummary | null;
}) {
  if (!initialData) {
    return (
      <Card className="mb-8">
        <p className="text-sm text-muted">
          Analytics unavailable. Run the Supabase migration and add page view tracking.
        </p>
      </Card>
    );
  }

  const { pageViews, contactCount, projectCount } = initialData;

  return (
    <div className="mb-10">
      <h2 className="mb-6 text-xl font-semibold text-foreground">Analytics</h2>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Total views
          </p>
          <p className="mt-2 text-3xl font-semibold text-foreground">
            {pageViews.total}
          </p>
        </Card>
        <Card>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Last 7 days
          </p>
          <p className="mt-2 text-3xl font-semibold text-foreground">
            {pageViews.last7Days}
          </p>
        </Card>
        <Card>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Contacts / Projects
          </p>
          <p className="mt-2 text-3xl font-semibold text-foreground">
            {contactCount} / {projectCount}
          </p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 text-sm font-semibold text-foreground">Top pages</h3>
          {pageViews.topPages.length === 0 ? (
            <p className="text-sm text-muted">No page views yet.</p>
          ) : (
            <div className="space-y-3">
              {pageViews.topPages.map((item) => (
                <div
                  key={item.path}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="truncate text-muted">{item.path}</span>
                  <Badge variant="muted">{item.count}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 className="mb-4 text-sm font-semibold text-foreground">Daily views (7d)</h3>
          {pageViews.dailyViews.length === 0 ? (
            <p className="text-sm text-muted">No recent activity.</p>
          ) : (
            <div className="space-y-3">
              {pageViews.dailyViews.map((item) => (
                <div
                  key={item.date}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <span className="text-muted">{item.date}</span>
                  <Badge variant="muted">{item.count}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
