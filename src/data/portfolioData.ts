export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  keyOutcomes?: string[];
  skillsUsed: string[];
  accentColor?: string;
}

export interface SkillCategory {
  title: string;
  description: string;
  skills: { name: string; level?: string; icon?: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  role: string;
  description: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  accentGradient: string;
  image?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location?: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    tagline: string;
    aboutSummary: string[];
    location: string;
    email: string;
    phone?: string;
    cvDownloadPath: string;
    portraitImagePath: string;
    stats: { label: string; value: string; suffix?: string }[];
    keyStrengths: string[];
    specializations: string[];
  };
  experiences: ExperienceItem[];
  skillCategories: SkillCategory[];
  featuredToolsMarquee: string[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: string[];
  socials: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    dribbble?: string;
    email?: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "VISHAL DHIMAN",
    title: "Full-Stack Software Engineer",
    tagline: "Front-end-focused Full-Stack Engineer with 2+ years of experience architecting scalable web applications using React, Next.js, Node.js, and TypeScript.",
    aboutSummary: [
      "Front-end-focused Full-Stack Software Engineer with 2+ years of experience architecting scalable web applications using React, Next.js, Node.js, and TypeScript.",
      "Skilled in component architecture, REST API integration, real-time workflows, state management, and performance optimization.",
      "Experienced with modern frontend patterns, microservices fundamentals, real-time WebSockets, and building maintainable, production-ready software across the full development lifecycle."
    ],
    location: "Punjab, India (Remote / Hybrid)",
    email: "dhimanvishal945@gmail.com",
    phone: "+91 7901837523",
    cvDownloadPath: "/cvimage/IMG_1902.PNG",
    portraitImagePath: "/cvimage/IMG_1902.PNG",
    stats: [
      { label: "Years Experience", value: "2", suffix: "+" },
      { label: "Coding Problems Solved", value: "500", suffix: "+" },
      { label: "Core Technologies", value: "15", suffix: "+" },
      { label: "Production Delivery", value: "100", suffix: "%" }
    ],
    keyStrengths: [
      "React & Next.js SSR/SSG Hydration",
      "TanStack Query & Redux State Management",
      "Real-Time WebSockets & Event-Driven UI",
      "Node.js & Microservices Fundamentals",
      "Core Web Vitals & Performance Optimization"
    ],
    specializations: [
      "Full-Stack Web Engineering",
      "Scalable Component Architecture",
      "Real-Time Workflows & WebSockets",
      "AI & LLM-Enabled Applications"
    ]
  },
  experiences: [
    {
      id: "exp-1",
      role: "Full-Stack Developer",
      company: "Klocrix Business Solutions",
      period: "Recent",
      location: "Mohali, India",
      summary: "Built and optimized high-performance React and Next.js web applications delivering reliable real-time user workflows.",
      responsibilities: [
        "Built and optimized responsive React/Next.js applications using TypeScript, Node.js, reusable components, code splitting, and lazy loading.",
        "Integrated REST APIs, Redux Toolkit, TanStack Query, and WebSockets to deliver reliable dashboards and real-time user workflows.",
        "Collaborated with design, backend, and business teams to ship production features, improve Core Web Vitals, and maintain clean, scalable code."
      ],
      keyOutcomes: [
        "Significantly improved Core Web Vitals through code splitting, tree shaking, and lazy loading.",
        "Delivered production-ready real-time dashboard workflows powered by WebSockets and TanStack Query."
      ],
      skillsUsed: ["React", "Next.js", "TypeScript", "Node.js", "Redux Toolkit", "TanStack Query", "WebSockets"],
      accentColor: "#0066ff"
    },
    {
      id: "exp-2",
      role: "Full-Stack Developer",
      company: "WorkVEU",
      period: "Remote",
      location: "India / Remote",
      summary: "Engineered comprehensive CRM modules and operational dashboards with modular state management architecture.",
      responsibilities: [
        "Developed CRM modules for lead capture, assignment, follow-ups, tasks, site visits, and operational dashboards.",
        "Created role-based interfaces, reusable components, validation, filters, search, and responsive layouts integrated with backend services.",
        "Improved performance and maintainability through modular architecture, custom hooks, caching, and optimized state-management patterns."
      ],
      keyOutcomes: [
        "Architected role-based modular CRM interfaces boosting operational workflow efficiency.",
        "Implemented custom hooks and caching patterns for instant UI response times."
      ],
      skillsUsed: ["React", "TypeScript", "Custom Hooks", "Caching", "REST APIs", "State Management"],
      accentColor: "#8b5cf6"
    },
    {
      id: "exp-3",
      role: "Full-Stack Developer",
      company: "Antier Solutions",
      period: "Mohali",
      location: "Mohali, India",
      summary: "Contributed to database-driven full-stack modules and rigorous deployment quality enhancements.",
      responsibilities: [
        "Contributed to full-stack modules using React, Node.js, TypeScript, REST APIs, authentication, and database-driven services.",
        "Improved delivery quality through Git workflows, code reviews, testing, debugging, deployment, and performance/security enhancements."
      ],
      keyOutcomes: [
        "Elevated code delivery standards via structured testing with Jest and Playwright.",
        "Enhanced security and database performance across full-stack authentication modules."
      ],
      skillsUsed: ["React", "Node.js", "TypeScript", "REST APIs", "Git Workflows", "Jest"],
      accentColor: "#06b6d4"
    }
  ],
  skillCategories: [
    {
      title: "Frontend & Architecture",
      description: "React, Next.js, React Native, rendering lifecycle, and modern architecture.",
      skills: [
        { name: "React & Next.js", level: "Expert" },
        { name: "TypeScript & JavaScript", level: "Expert" },
        { name: "React Native", level: "Advanced" },
        { name: "Tailwind CSS & Material UI", level: "Master" },
        { name: "Storybook & Atomic Design", level: "Advanced" },
        { name: "SSR, SSG & Hydration", level: "Expert" }
      ]
    },
    {
      title: "Backend & Data Engineering",
      description: "Node.js, microservices, databases, caching, and cloud infrastructure.",
      skills: [
        { name: "Node.js, Express & Fastify", level: "Expert" },
        { name: "MongoDB & PostgreSQL", level: "Advanced" },
        { name: "Redis & DynamoDB", level: "Advanced" },
        { name: "REST APIs & WebSockets", level: "Master" },
        { name: "Docker & CI/CD Actions", level: "Intermediate" },
        { name: "AWS & GCP Fundamentals", level: "Intermediate" }
      ]
    },
    {
      title: "State, Testing & Performance",
      description: "TanStack Query, Core Web Vitals, testing suites, and optimization tools.",
      skills: [
        { name: "TanStack Query & Redux Toolkit", level: "Master" },
        { name: "Jest & Playwright", level: "Advanced" },
        { name: "Core Web Vitals (LCP, CLS, INP)", level: "Expert" },
        { name: "Lighthouse & Chrome DevTools", level: "Master" },
        { name: "C++ & DSA (500+ Solved)", level: "Expert" },
        { name: "AI/LLM Application Dev", level: "Advanced" }
      ]
    }
  ],
  featuredToolsMarquee: [
    "REACT", "NEXT.JS", "TYPESCRIPT", "NODE.JS", "TANSTACK QUERY",
    "REDUX TOOLKIT", "WEBSOCKETS", "TAILWIND CSS", "DOCKER", "REDIS",
    "KAFKA", "POSTGRESQL", "MONGODB", "JEST", "PLAYWRIGHT"
  ],
  projects: [
    {
      id: "proj-1",
      title: "UIForge — Design System Platform",
      category: "Frontend Architecture & Design Systems",
      role: "Lead Front-End Architect",
      description: "Built a reusable design system library with accessible APIs, ARIA support, keyboard navigation, responsive behavior, and Storybook documentation using atomic-design principles.",
      techStack: ["React", "TypeScript", "Tailwind CSS", "Storybook", "Vite"],
      featured: true,
      accentGradient: "from-blue-600/30 via-cyan-500/20 to-purple-600/30",
      image: "/projects/uiforge.png"
    },
    {
      id: "proj-2",
      title: "RailFlow — Distributed Booking Platform",
      category: "Microservices & Distributed Systems",
      role: "Full-Stack Engineer",
      description: "Designed a fault-tolerant booking platform with API Gateway controls, Kafka/Saga workflows, Redis caching, and Elasticsearch autocomplete/fuzzy search.",
      techStack: ["Node.js", "TypeScript", "Docker", "Redis", "Kafka", "Elasticsearch", "PostgreSQL"],
      featured: true,
      accentGradient: "from-purple-600/30 via-pink-500/20 to-blue-600/30",
      image: "/projects/railflow.png"
    },
    {
      id: "proj-3",
      title: "AI/LLM Automation Studio",
      category: "Artificial Intelligence & Chatbots",
      role: "Full-Stack AI Developer",
      description: "Built AI/LLM-enabled applications for intelligent chatbots, automated content generation, workflow automation, and real-time user support integrations.",
      techStack: ["React", "Next.js", "Node.js", "LLM APIs", "WebSockets"],
      featured: true,
      accentGradient: "from-cyan-600/30 via-blue-500/20 to-indigo-600/30",
      image: "/projects/ai_workflow.png"
    }
  ],
  education: [
    {
      id: "edu-1",
      degree: "Bachelor of Science (B.Sc. in Computer Science)",
      institution: "Guru Nanak Dev University",
      period: "August 2021 – June 2024",
      location: "Punjab, India",
      details: "Studied Computer Science fundamentals, Data Structures & Algorithms, Database Management Systems, Software Engineering, and Web Development."
    }
  ],
  certifications: [
    {
      id: "cert-1",
      title: "ASB Full-Stack Developer",
      issuer: "ASB Certification",
      year: "Certified"
    },
    {
      id: "cert-2",
      title: "React Native From Scratch to Pro",
      issuer: "iNeuron",
      year: "Certified"
    },
    {
      id: "cert-3",
      title: "Node.js From Scratch to Pro",
      issuer: "iNeuron",
      year: "Certified"
    },
    {
      id: "cert-4",
      title: "Problem Solving",
      issuer: "HackerRank",
      year: "Verified"
    }
  ],
  achievements: [
    "Solved 500+ coding problems on DSA and competitive programming platforms.",
    "Built AI/LLM-enabled applications for chatbots, content generation, workflow automation, and user support."
  ],
  socials: {
    linkedin: "https://linkedin.com/in/vishal-dhiman",
    github: "https://github.com/dhimanvishal945",
    email: "dhimanvishal945@gmail.com"
  }
};
