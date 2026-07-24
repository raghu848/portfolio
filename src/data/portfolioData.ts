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
      { label: "Live Projects Shipped", value: "8", suffix: "+" },
      { label: "Years Experience", value: "2", suffix: "+" },
      { label: "Coding Problems Solved", value: "500", suffix: "+" },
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
      title: "PRESTIGE — Luxury Platform",
      category: "Luxury E-Commerce & Real Estate",
      role: "Full-Stack Developer",
      description: "High-end luxury digital platform featuring interactive property showcases, sleek glassmorphism UI, and optimized Next.js rendering.",
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://prestige-gilt-tau.vercel.app",
      featured: true,
      accentGradient: "from-blue-600/30 via-cyan-500/20 to-purple-600/30",
      image: "/projects/uiforge.png"
    },
    {
      id: "proj-2",
      title: "KLOCRIX — Enterprise SaaS Portal",
      category: "Enterprise Web Engineering",
      role: "Full-Stack Developer",
      description: "Enterprise SaaS application built with Next.js, Redux Toolkit, REST APIs, and lazy loading for optimized Core Web Vitals.",
      techStack: ["React", "Next.js", "TypeScript", "Redux Toolkit", "Node.js"],
      liveUrl: "https://klocrix-new.vercel.app",
      featured: true,
      accentGradient: "from-purple-600/30 via-pink-500/20 to-blue-600/30",
      image: "/projects/railflow.png"
    },
    {
      id: "proj-3",
      title: "Dr. Gourav Saini Orthopedics",
      category: "Healthcare & Patient Portal",
      role: "Full-Stack Developer",
      description: "Production medical practice web platform with online appointment booking, patient resource hub, and responsive medical UI.",
      techStack: ["React", "Next.js", "Tailwind CSS", "REST APIs"],
      liveUrl: "https://www.drgauravsainiortho.com",
      featured: true,
      accentGradient: "from-cyan-600/30 via-blue-500/20 to-indigo-600/30",
      image: "/projects/ai_workflow.png"
    },
    {
      id: "proj-4",
      title: "NZ SERVICES — Corporate Portal",
      category: "Corporate Services Platform",
      role: "Full-Stack Developer",
      description: "Corporate services application providing service requests, dynamic workflow routing, and client dashboards.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
      liveUrl: "https://nz-services.vercel.app",
      featured: true,
      accentGradient: "from-indigo-600/30 via-purple-500/20 to-cyan-600/30",
      image: "/projects/uiforge.png"
    },
    {
      id: "proj-5",
      title: "AI BOT MODEL — Agent Platform",
      category: "Artificial Intelligence & Chatbots",
      role: "Full-Stack AI Engineer",
      description: "AI/LLM-enabled application for intelligent conversational agents, real-time WebSockets, and automated workflow assistance.",
      techStack: ["React", "Next.js", "LLM APIs", "WebSockets", "Node.js"],
      liveUrl: "https://ai-bot-model-bay.vercel.app",
      featured: true,
      accentGradient: "from-blue-600/30 via-indigo-500/20 to-purple-600/30",
      image: "/projects/ai_workflow.png"
    },
    {
      id: "proj-6",
      title: "GDPL — Logistics Portal",
      category: "Logistics & Industrial Web App",
      role: "Full-Stack Developer",
      description: "Industrial logistics platform featuring dynamic tracking, administrative controls, and database-driven management.",
      techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
      liveUrl: "https://gdpl-three.vercel.app",
      featured: true,
      accentGradient: "from-purple-600/30 via-cyan-500/20 to-blue-600/30",
      image: "/projects/railflow.png"
    },
    {
      id: "proj-7",
      title: "EMPIRUS — Tech Hub",
      category: "Enterprise Web App",
      role: "Full-Stack Developer",
      description: "Scalable web platform engineered with Next.js App Router, modular design system, and fast API integration.",
      techStack: ["Next.js", "TypeScript", "TanStack Query", "Tailwind CSS"],
      liveUrl: "https://empirus.vercel.app",
      featured: true,
      accentGradient: "from-cyan-600/30 via-purple-500/20 to-indigo-600/30",
      image: "/projects/uiforge.png"
    },
    {
      id: "proj-8",
      title: "REGAL RESIDENCIA — Real Estate",
      category: "Real Estate & Property Showcase",
      role: "Full-Stack Developer",
      description: "Architectural real estate application featuring property listings, high-resolution visual galleries, and interactive inquiry workflows.",
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://regal-residecia-z724.vercel.app",
      featured: true,
      accentGradient: "from-indigo-600/30 via-blue-500/20 to-cyan-600/30",
      image: "/projects/railflow.png"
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
