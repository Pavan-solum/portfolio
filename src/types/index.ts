export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  long_description?: string | null;
  tech_stack: string[];
  github_url?: string | null;
  live_url?: string | null;
  image_url?: string | null;
  problem?: string | null;
  solution?: string | null;
  impact?: string | null;
  highlights?: string[];
  featured: boolean;
  sort_order: number;
  created_at?: string;
};

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
  website?: string;
};

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags?: string[];
};

export type PageViewStats = {
  total: number;
  last7Days: number;
  topPages: { path: string; count: number }[];
  dailyViews: { date: string; count: number }[];
};

export type AnalyticsSummary = {
  pageViews: PageViewStats;
  contactCount: number;
  projectCount: number;
};
