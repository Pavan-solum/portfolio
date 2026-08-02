export type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export type Education = {
  degree: string;
  institution: string;
  period: string;
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export const profile = {
  name: "Pavan Kumar V",
  title: "Frontend Engineer",
  subtitle: "Vue.js · React · TypeScript",
  tagline:
    "I build enterprise SaaS UIs and full-stack features with Vue.js, React, and Node.js.",
  bio: "Software Engineer with 3+ years building frontend and full-stack enterprise applications. Strong in Vue.js (2 & 3), React, TypeScript, and Node.js — with hands-on experience in Vue migrations, state management, reusable UI systems, and performance improvements.",
  email: "vpavan.j7@gmail.com",
  phone: "+91 8050693154",
  location: "Bangalore, India",
  github: "https://github.com/PavanTyss",
  linkedin: "https://linkedin.com/in/pavan-kumar-vel",
  resumeUrl: "/pavan.pdf",
  /** Skills recruiters should see first */
  coreSkills: [
    "Vue.js (2 & 3)",
    "React.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Vite",
    "Pinia / Vuex",
    "Tailwind CSS",
  ],
  skillCategories: [
    {
      category: "Core stack",
      skills: [
        "Vue.js (2 & 3)",
        "React.js",
        "TypeScript",
        "JavaScript",
        "HTML",
        "CSS",
        "Nuxt.js",
        "Next.js",
      ],
    },
    {
      category: "UI & state",
      skills: [
        "Tailwind CSS",
        "PrimeVue",
        "Kendo UI",
        "Vuetify",
        "Bootstrap",
        "Pinia",
        "Vuex",
        "Redux",
      ],
    },
    {
      category: "Backend & cloud",
      skills: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "SQL",
        "MongoDB",
        "AWS S3",
        "AWS Lambda",
      ],
    },
    {
      category: "Tooling",
      skills: ["Git", "Vite", "Webpack", "npm", "Postman", "Bitbucket", "Jira"],
    },
  ] satisfies SkillCategory[],
  experience: [
    {
      role: "Software Engineer",
      company: "Solum Technologies India Private Limited, Bangalore",
      period: "Apr 2025 — Present",
      highlights: [
        "Developed features for store schedule, sensor details, extended duration list, and label status email notifications in the SaaS application.",
        "Delivered UI improvements and bug fixes across the SaaS platform to enhance usability and reliability.",
        "Contributed to 30% of the application's migration from Vue 2 to Vue 3 using Composition API and Vite.",
        "Built Widgets and Chatbot UI components for the SSP (Smart Store Platform) application.",
        "Worked on Content and Image Library features for the EPS (Electronic Pricing System) application.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Vince Software India Pvt Ltd, Bangalore",
      period: "Oct 2024 — Feb 2025",
      highlights: [
        "Led feature development and migrated 20+ Vue components from Vue 2 to Vue 3, improving maintainability.",
        "Optimized state management with Vuex/Pinia, reducing data loading times by 30%.",
        "Developed role-based access control systems, enhancing application security.",
        "Improved API response times and database queries for better performance.",
        "Worked on backend development with AWS Lambda and EventBridge for event-driven processing.",
      ],
    },
    {
      role: "Junior Software Engineer",
      company: "Vince Software India Pvt Ltd, Bangalore",
      period: "Nov 2022 — Sept 2024",
      highlights: [
        "Developed and enhanced web applications using Vue.js with a focus on UI improvements and component reusability.",
        "Integrated RESTful APIs and managed application state with Vuex/Pinia.",
        "Resolved major UI-related bugs, including notifications, reusable search components, and language localization.",
        "Implemented advanced search functionalities with customized table features for user-friendly data display.",
      ],
    },
  ] satisfies Experience[],
  education: [
    {
      degree: "Bachelor of Engineering in Electronics and Communication",
      institution: "B M S College of Engineering, Bangalore",
      period: "2014 — 2018",
    },
  ] satisfies Education[],
};

export const allSkills = profile.skillCategories.flatMap((group) => group.skills);
