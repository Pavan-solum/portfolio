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
  title: "Software Engineer",
  tagline:
    "Frontend & full-stack developer building scalable web applications with Vue.js, React, and Node.js.",
  bio: "Results-driven Software Engineer with 2.5+ years of experience in frontend and full-stack development. I specialize in HTML, CSS, JavaScript, TypeScript, Vue.js (2 & 3), React.js, and Node.js — with strong expertise in UI frameworks, state management, and cloud services integration.",
  email: "vpavan.j7@gmail.com",
  phone: "+91 8050693154",
  location: "Bangalore, India",
  github: "https://github.com/PavanTyss",
  linkedin: "https://linkedin.com/in/pavan-kumar-vel",
  resumeUrl: "/pavan.pdf",
  skillCategories: [
    {
      category: "Languages",
      skills: ["JavaScript", "TypeScript", "HTML", "CSS", "JSON"],
    },
    {
      category: "Frontend",
      skills: ["Vue.js (2 & 3)", "React.js", "Nuxt.js", "Next.js"],
    },
    {
      category: "UI Libraries",
      skills: [
        "Bootstrap",
        "Tailwind CSS",
        "PrimeVue",
        "Kendo UI",
        "Chart.js",
        "Vuetify",
        "vue-router",
      ],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express.js", "RESTful APIs", "Axios"],
    },
    {
      category: "State Management",
      skills: ["Vuex", "Pinia", "Redux"],
    },
    {
      category: "Databases",
      skills: ["SQL", "MongoDB"],
    },
    {
      category: "Cloud",
      skills: ["AWS S3", "AWS Lambda", "EventBridge"],
    },
    {
      category: "Tools",
      skills: [
        "Git",
        "GitHub",
        "Bitbucket",
        "Postman",
        "VS Code",
        "npm",
        "Vite",
        "Webpack",
        "Jira",
        "Notion",
      ],
    },
  ] satisfies SkillCategory[],
  experience: [
    {
      role: "Software Engineer",
      company: "Vince Software India Pvt Ltd, Bangalore",
      period: "Oct 2024 — Present",
      highlights: [
        "Migrated 20+ Vue components from Vue 2 to Vue 3.",
        "Optimized state management with Vuex/Pinia, reducing data loading times by 30%.",
        "Developed role-based access control systems and improved API/database performance.",
        "Worked on backend development with AWS Lambda and EventBridge.",
      ],
    },
    {
      role: "Junior Software Engineer",
      company: "Vince Software India Pvt Ltd, Bangalore",
      period: "Nov 2022 — Sept 2024",
      highlights: [
        "Developed web applications using Vue.js with a focus on UI improvements and component reusability.",
        "Resolved UI-related bugs, including enhancing notifications and developing reusable search components.",
        "Implemented advanced search functionalities with customized table features.",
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

// Flat list for simple displays
export const allSkills = profile.skillCategories.flatMap((group) => group.skills);
