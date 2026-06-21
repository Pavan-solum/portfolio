export type Project = {
  id: string;
  title: string;
  description: string;
  long_description?: string | null;
  tech_stack: string[];
  github_url?: string | null;
  live_url?: string | null;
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
};
