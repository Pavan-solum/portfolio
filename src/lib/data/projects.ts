import type { Project } from "@/types";

export const seedProjects: Project[] = [
  {
    id: "0",
    slug: "assetly",
    title: "Assetly — IT Asset Management",
    description:
      "Personal multi-tenant SaaS for IT asset lifecycle, assignments, QR lookup, and executive dashboards.",
    long_description:
      "Assetly is my personal IT Asset & Remote Management Platform demo. Built as a multi-tenant SaaS for asset inventory, employee/department management, assignment workflows, warranty tracking, QR code lookup, audit trails, and dashboards. Live demo: https://assetly-web.vercel.app — recruiter preview (read-only) guest@assetly.demo / ViewOnly@2026.",
    tech_stack: [
      "React",
      "TypeScript",
      "Material UI",
      "Redux Toolkit",
      "Vite",
      "PostgreSQL",
    ],
    github_url: "https://github.com/404FoundersLab/assetly",
    live_url: "https://assetly-web.vercel.app",
    image_url: "/projects/assetly.svg",
    problem:
      "IT teams need a clear way to track assets across tenants — inventory, ownership, warranties, and audit history — without juggling spreadsheets.",
    solution:
      "Designed and built a multi-tenant React + TypeScript SPA with RBAC login, asset CRUD and lifecycle states, assignment/return flows, QR scan lookup, warranty/vendor tracking, and an executive dashboard.",
    impact:
      "Shipped a working personal SaaS demo with live deployment and documented architecture for multi-tenant asset operations.",
    highlights: [
      "Multi-tenant login with RBAC",
      "Asset inventory & lifecycle CRUD",
      "QR code generation & scan lookup",
      "Assignment workflows & audit trail",
      "Read-only guest demo: guest@assetly.demo / ViewOnly@2026",
    ],
    featured: true,
    sort_order: 0,
  },
  {
    id: "1",
    slug: "saas-platform",
    title: "SaaS Platform",
    description:
      "Enterprise SaaS application with store scheduling, sensor management, and label status notifications.",
    long_description:
      "Worked on store schedule, sensor details, extended duration list, and label status email notification features. Contributed 30% of the Vue 2 to Vue 3 migration using Composition API and Vite.",
    tech_stack: ["Vue.js (2 & 3)", "Vite", "JavaScript", "HTML", "CSS"],
    github_url: null,
    live_url: null,
    image_url: "/projects/saas-platform.svg",
    problem:
      "Retail operations needed a unified SaaS platform to manage store schedules, sensor data, and automated label status notifications.",
    solution:
      "Built and enhanced Vue.js features across scheduling, sensor details, and notification modules while contributing to the Vue 3 migration with Vite and Composition API.",
    impact:
      "Improved platform reliability and contributed to 30% of the Vue 2 → Vue 3 migration, enabling faster feature delivery.",
    highlights: [
      "Store schedule & sensor details",
      "Label status email notifications",
      "Vue 2 → Vue 3 migration (30%)",
    ],
    featured: true,
    sort_order: 1,
  },
  {
    id: "2",
    slug: "ssp-smart-store",
    title: "SSP — Smart Store Platform",
    description:
      "Smart Store Platform with Widgets and Chatbot UI components for retail operations.",
    long_description:
      "Built Widgets and Chatbot UI components for the SSP (Smart Store Platform) application, enabling interactive in-store experiences.",
    tech_stack: ["Vue.js", "JavaScript", "HTML", "CSS"],
    github_url: null,
    live_url: null,
    image_url: "/projects/ssp-smart-store.svg",
    problem:
      "Smart retail stores needed configurable widgets and conversational UI to engage customers and streamline operations.",
    solution:
      "Developed reusable Widget and Chatbot UI components integrated into the Smart Store Platform frontend.",
    impact:
      "Delivered interactive UI modules that enhanced the in-store digital experience.",
    highlights: ["Widgets UI", "Chatbot components", "Smart Store Platform"],
    featured: true,
    sort_order: 2,
  },
  {
    id: "3",
    slug: "eps-e-paper-signage",
    title: "EPS — E Paper Signage",
    description:
      "Content and Image Library features for the E Paper Signage application.",
    long_description:
      "Worked on Content and Image Library features for the EPS (E Paper Signage) application, enabling retailers to manage digital signage content and media.",
    tech_stack: ["Vue.js", "JavaScript", "HTML", "CSS"],
    github_url: null,
    live_url: null,
    image_url: "/projects/eps-pricing.svg",
    problem:
      "Retailers needed a centralized system to manage e-paper signage content and image assets across stores.",
    solution:
      "Built Content and Image Library UI features with Vue.js for managing digital signage assets and media.",
    impact:
      "Enabled efficient content management for e-paper signage across retail locations.",
    highlights: ["Content Library", "Image Library", "E Paper Signage"],
    featured: false,
    sort_order: 3,
  },
  {
    id: "4",
    slug: "vince-live",
    title: "Vince Live",
    description:
      "Full-stack platform with scheduler configuration, workflow editor, and audit logs.",
    long_description:
      "Developed scheduler configuration, workflow editor, and audit logs — reducing manual task setup by 40%. Migrated from Vue 2 to Vue 3 with Yup validation integration.",
    tech_stack: [
      "Vue.js",
      "Nuxt.js",
      "TypeScript",
      "PrimeVue",
      "Pinia",
      "Node.js",
      "AWS Lambda",
    ],
    github_url: null,
    live_url: null,
    image_url: "/projects/vince-live.svg",
    problem:
      "Enterprise teams needed a unified interface to configure schedulers, manage workflows, and track audit history.",
    solution:
      "Built modular Nuxt.js features with PrimeVue, workflow editor, audit logs, and Vue 2 → Vue 3 migration with Yup entity validation.",
    impact:
      "Reduced manual task setup by 40% and improved workflow configuration speed across production environments.",
    highlights: [
      "Scheduler configuration",
      "Workflow editor",
      "40% reduction in manual setup",
    ],
    featured: true,
    sort_order: 4,
  },
  {
    id: "5",
    slug: "price-helper",
    title: "Price Helper",
    description:
      "React application for invalid price handling, cross-page data migration, and optimized UI/UX.",
    long_description:
      "Led development of the invalid price feature and managed cross-page data migration. Built with React, Tailwind CSS, and Redux.",
    tech_stack: ["React.js", "Tailwind CSS", "Redux", "JavaScript"],
    github_url: null,
    live_url: null,
    image_url: "/projects/price-helper.svg",
    problem:
      "Pricing workflows required reliable invalid price detection, cross-page data migration, and a polished user experience.",
    solution:
      "Implemented React + Redux architecture with Tailwind UI, invalid price feature, and cross-page data migration flows.",
    impact:
      "Improved data integrity and user experience through optimized UI/UX design and reliable state management.",
    highlights: [
      "Invalid price feature",
      "Cross-page data migration",
      "Redux state architecture",
    ],
    featured: true,
    sort_order: 5,
  },
  {
    id: "6",
    slug: "pick-n-pack",
    title: "Pick N Pack",
    description:
      "Warehouse order tracking with optimized search filters, dynamic cards, and customized data tables.",
    long_description:
      "Vue.js application using Kendo UI and Vuex with Vee-validate. Features warehouse order tracking, dynamic cards, and critical migration tasks.",
    tech_stack: ["Vue.js", "Kendo UI", "Vuex", "Vue-router", "Vee-validate"],
    github_url: null,
    live_url: null,
    image_url: "/projects/pick-n-pack.svg",
    problem:
      "Warehouse teams needed faster order lookup, customizable tables, and reliable validation during pick-and-pack operations.",
    solution:
      "Developed search filters, dynamic cards, and Kendo UI table customizations with Vuex state and Vee-validate forms.",
    impact:
      "Completed critical migration tasks and improved warehouse operational efficiency.",
    highlights: [
      "Warehouse order tracking",
      "Dynamic cards",
      "Custom data tables",
    ],
    featured: false,
    sort_order: 6,
  },
];
