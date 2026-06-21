import type { Project } from "@/types";

export const seedProjects: Project[] = [
  {
    id: "1",
    title: "Vince Live",
    description:
      "Full-stack platform with scheduler configuration, workflow editor, and audit logs.",
    long_description:
      "Built with Vue.js, Nuxt.js, SCSS, and PrimeVue. Includes scheduler configuration, workflow editor, and comprehensive audit logging for enterprise workflows.",
    tech_stack: ["Vue.js", "Nuxt.js", "SCSS", "PrimeVue"],
    github_url: null,
    live_url: null,
    featured: true,
    sort_order: 1,
  },
  {
    id: "2",
    title: "Price Helper",
    description:
      "React application focused on optimized UI/UX design and data integrity.",
    long_description:
      "Developed with React.js, Tailwind CSS, and Redux. Delivered a polished user experience with robust state management and reliable data handling.",
    tech_stack: ["React.js", "Tailwind CSS", "Redux"],
    github_url: null,
    live_url: null,
    featured: true,
    sort_order: 2,
  },
  {
    id: "3",
    title: "Pick N Pack",
    description:
      "Warehouse order tracking with dynamic cards and customized data tables.",
    long_description:
      "Vue.js application using Kendo UI and Vuex. Features advanced field group search, table components with row details, context menus, and dynamic sorting.",
    tech_stack: ["Vue.js", "Kendo UI", "Vuex"],
    github_url: null,
    live_url: null,
    featured: true,
    sort_order: 3,
  },
];
