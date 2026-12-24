export type SkillCategory =
  | "All"
  | "Frontend"
  | "Backend"
  | "Mobile & Tools"
  | "Design";

export type Skill = {
  name: string;
  level: number;
  icon: string;
  category: Exclude<SkillCategory, "All">;
  description: string;
};

export const skillCategories: SkillCategory[] = [
  "All",
  "Frontend",
  "Backend",
  "Mobile & Tools",
  "Design",
];

export const skills: Skill[] = [
  // Frontend
  {
    name: "React.js",
    level: 88,
    icon: "Code2",
    category: "Frontend",
    description: "Component architecture, Custom Hooks, State Management & Fiber reconciliation.",
  },
  {
    name: "Next.js",
    level: 85,
    icon: "Zap",
    category: "Frontend",
    description: "App Router, Server Components, SSR/SSG, Dynamic Routing & SEO optimization.",
  },
  {
    name: "TypeScript",
    level: 80,
    icon: "FileCode",
    category: "Frontend",
    description: "Strict typing, Generics, Interfaces, Type guards & Enterprise code safety.",
  },
  {
    name: "Tailwind CSS",
    level: 90,
    icon: "Layout",
    category: "Frontend",
    description: "Utility-first design systems, Responsive layouts & Glassmorphism themes.",
  },
  {
    name: "Angular",
    level: 72,
    icon: "Sparkles",
    category: "Frontend",
    description: "Component-based architecture, Services, RxJS & reactive forms.",
  },
  {
    name: "HTML5 / CSS3",
    level: 92,
    icon: "Globe",
    category: "Frontend",
    description: "Semantic HTML structure, CSS Grid/Flexbox, Keyframes & Accessibility (a11y).",
  },

  // Backend
  {
    name: "Node.js",
    level: 82,
    icon: "Server",
    category: "Backend",
    description: "Asynchronous I/O, Event loop tuning, Express middleware & Microservices.",
  },
  {
    name: "Express.js",
    level: 82,
    icon: "Cpu",
    category: "Backend",
    description: "RESTful API design, Middleware chains, Error handling & JWT authentication.",
  },
  {
    name: "MongoDB",
    level: 78,
    icon: "Database",
    category: "Backend",
    description: "Mongoose ODM, Aggregation pipelines, Indexing & Schema validation.",
  },
  {
    name: "REST APIs",
    level: 85,
    icon: "Network",
    category: "Backend",
    description: "Resource structuring, CORS policies, Rate limiting & OpenAPI specs.",
  },

  // Mobile & Tools
  {
    name: "Flutter",
    level: 75,
    icon: "Smartphone",
    category: "Mobile & Tools",
    description: "Cross-platform mobile apps for Android & iOS with Dart and Supabase integration.",
  },
  {
    name: "Git & GitHub",
    level: 85,
    icon: "GitBranch",
    category: "Mobile & Tools",
    description: "Version control workflows, Feature branching, Pull requests & Merge strategies.",
  },
  {
    name: "Supabase",
    level: 74,
    icon: "Cloud",
    category: "Mobile & Tools",
    description: "Real-time database, Auth, Row-level security & Edge Functions.",
  },
  {
    name: "Postman",
    level: 82,
    icon: "Send",
    category: "Mobile & Tools",
    description: "API testing, Automated collection suites, Environment variables & Mocking.",
  },

  // Design
  {
    name: "UI/UX Design",
    level: 75,
    icon: "Palette",
    category: "Design",
    description: "Wireframing, High-fidelity mockups, Visual hierarchy & Design tokens.",
  },
  {
    name: "Responsive Web Design",
    level: 92,
    icon: "Monitor",
    category: "Design",
    description: "Mobile-first layouts, Fluid typography & Cross-browser consistency.",
  },
];

export const marqueeTechnologies = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "Express.js",
  "Angular",
  "Flutter",
  "Supabase",
  "Git & GitHub",
  "REST APIs",
];
