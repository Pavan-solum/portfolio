import { createAdminClient } from "@/lib/supabase/admin";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { PageViewStats } from "@/types";

export async function recordPageView(path: string, referrer?: string) {
  if (!isSupabaseConfigured()) return;

  const supabase = await createClient();
  await supabase.from("page_views").insert({
    path,
    referrer: referrer ?? null,
  });
}

export async function getPageViewStats(): Promise<PageViewStats> {
  const admin = createAdminClient();
  if (!admin) {
    return { total: 0, last7Days: 0, topPages: [], dailyViews: [] };
  }

  const { data, error } = await admin
    .from("page_views")
    .select("path, created_at")
    .order("created_at", { ascending: false })
    .limit(5000);

  if (error || !data) {
    return { total: 0, last7Days: 0, topPages: [], dailyViews: [] };
  }

  const now = Date.now();
  const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;

  const pageCounts = new Map<string, number>();
  const dailyCounts = new Map<string, number>();
  let last7Days = 0;

  for (const row of data) {
    const created = new Date(String(row.created_at)).getTime();
    const path = String(row.path);

    pageCounts.set(path, (pageCounts.get(path) ?? 0) + 1);

    if (created >= sevenDaysAgo) {
      last7Days += 1;
      const dateKey = String(row.created_at).slice(0, 10);
      dailyCounts.set(dateKey, (dailyCounts.get(dateKey) ?? 0) + 1);
    }
  }

  const topPages = [...pageCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([path, count]) => ({ path, count }));

  const dailyViews = [...dailyCounts.entries()]
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, count]) => ({ date, count }));

  return {
    total: data.length,
    last7Days,
    topPages,
    dailyViews,
  };
}
