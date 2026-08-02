import type { Project } from "@/types";

export const seedProjects: Project[] = [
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
    slug: "eps-pricing",
    title: "EPS — Electronic Pricing System",
    description:
      "Content and Image Library features for the Electronic Pricing System application.",
    long_description:
      "Worked on Content and Image Library features for the EPS (Electronic Pricing System), enabling retailers to manage digital shelf content.",
    tech_stack: ["Vue.js", "JavaScript", "HTML", "CSS"],
    github_url: null,
    live_url: null,
    image_url: "/projects/eps-pricing.svg",
    problem:
      "Retailers needed a centralized system to manage electronic pricing content and image assets across stores.",
    solution:
      "Built Content and Image Library UI features with Vue.js for managing digital pricing assets and media.",
    impact:
      "Enabled efficient content management for electronic shelf labels across retail locations.",
    highlights: ["Content Library", "Image Library", "Electronic Pricing"],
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
  {
    id: "7",
    slug: "pfoudler-item-search",
    title: "Pfoudler Item Search",
    description:
      "Advanced field group search with intuitive UI, row details, context menus, and dynamic sorting.",
    long_description:
      "Created advanced field group search functionality with customized table components featuring row details, context menus, and dynamic sorting.",
    tech_stack: ["Vue.js", "JavaScript", "Kendo UI"],
    github_url: null,
    live_url: null,
    image_url: "/projects/pfoudler-item-search.svg",
    problem:
      "Users needed powerful field group search with rich table interactions including row details and context menus.",
    solution:
      "Built advanced search UI with customizable table components, context menus, and dynamic sorting capabilities.",
    impact:
      "Delivered an intuitive search experience that improved data discovery and user productivity.",
    highlights: [
      "Field group search",
      "Context menus",
      "Dynamic table sorting",
    ],
    featured: false,
    sort_order: 7,
  },
];
