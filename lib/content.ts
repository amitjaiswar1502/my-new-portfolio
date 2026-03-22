export type NavItem = {
  href: string;
  label: string;
};

export type ArtifactSize = "featured" | "compact";

export type ArtifactEntry = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
  size: ArtifactSize;
};

export type StackGroup = {
  id: string;
  title: string;
  items: string[];
};

export type TimelineEntry = {
  id: string;
  range: string;
  title: string;
  org: string;
  detail: string;
};

export type SocialLink = {
  id: string;
  label: string;
  href: string;
};

export type NavCta = {
  label: string;
  href: string;
};

export const siteContent = {
  siteTitle: "AMIT JAISWAR",
  /** Primary in-header links (reference: WORK, SKILLS, JOURNEY, CONTACT). */
  navItems: [
    { href: "#projects", label: "Work" },
    { href: "#skills", label: "Skills" },
    { href: "#about", label: "Journey" },
    { href: "#contact", label: "Contact" },
  ] satisfies NavItem[],
  navCta: { label: "HIRE ME", href: "#contact" } satisfies NavCta,

  hero: {
    eyebrow: "FULL STACK DEVELOPER // CRAFTING DIGITAL ARTIFACTS",
    line1: "AMIT",
    line2: "JAISWAR",
    descriptor:
      "Passionate web developer building innovative, user-friendly applications. Clean code, modern design, and fast performance—lifelong learning as the foundation for growth and creativity.",
    manifestoLabel: "Manifesto",
    manifesto:
      "Writing maintainable, efficient code. Creating beautiful interfaces. Optimizing for speed. The stack is a toolkit; the craft is judgment, restraint, and shipping work that survives real users.",
    primaryCta: { label: "SEE MY WORK", href: "#projects" },
    secondaryCta: { label: "GET IN TOUCH", href: "#contact" },
  },

  projectsSection: {
    eyebrow: "Portfolio",
    title: "SELECTED ARTIFACTS",
    subtitle:
      "Recent builds spanning e-commerce, React apps, and full-stack experiments—same discipline, different constraints.",
  },

  artifacts: [
    {
      id: "a1",
      title: "Next.js E‑commerce & Product Builds",
      description:
        "Led a team of three on a modern Next.js application with e-commerce, a blog, and robust user authentication. Focused on frontend development and UI/UX, SEO, performance, and deployment workflows.",
      tags: ["Next.js", "Auth", "SEO"],
      link: "https://muzii.in/",
      github: "https://github.com/amitjaiswar1502/",
      size: "featured",
    },
    {
      id: "a2",
      title: "News React App",
      description:
        "News experience built with React—routing, data-driven views, and a clean reading layout.",
      tags: ["React", "JavaScript"],
      link: "#",
      github: "https://github.com/amitjaiswar1502/",
      size: "compact",
    },
    {
      id: "a3",
      title: "Netflix Clone with Firebase",
      description:
        "Streaming-style UI with Firebase-backed auth and data—personal project from the journey line.",
      tags: ["React", "Firebase"],
      link: "#",
      github: "https://github.com/amitjaiswar1502/",
      size: "compact",
    },
    {
      id: "a4",
      title: "Text Manipulation React App",
      description:
        "Utility app for transforming text—live on a dedicated subdomain.",
      tags: ["React", "Vite"],
      link: "https://textmanipulation.amitjaiswar.in/",
      github: "https://github.com/amitjaiswar1502/",
      size: "compact",
    },
  ] satisfies ArtifactEntry[],

  stackSection: {
    eyebrow: "02 / SYMBOLS",
    title: "THE STACK",
    subtitle: "Technologies from my live portfolio—frontend, backend, data, and how I ship.",
  },

  stackGroups: [
    {
      id: "frontend",
      title: "Frontend",
      items: ["React", "Next.js", "JavaScript", "CSS", "Tailwind", "Bootstrap"],
    },
    {
      id: "backend",
      title: "Backend",
      items: ["Node.js", "Express", "Python", "Mongo", "MySQL"],
    },
    {
      id: "tools",
      title: "Tools",
      items: ["Prisma"],
    },
    {
      id: "methods",
      title: "Methods",
      items: ["UI/UX", "SEO", "Performance", "Deployment"],
    },
  ] satisfies StackGroup[],

  aboutSection: {
    eyebrow: "About",
    title: "BEYOND THE CODE",
    subtitle:
      "Changelog from the journey—two years in web development, from client work to personal experiments.",
  },

  about: {
    paragraphs: [
      "Passionate web developer creating innovative and user-friendly applications. I believe in lifelong learning as the foundation for growth and creativity.",
      "I have been working in web development for the past two years—shipping e-commerce and product work with Next.js, and sharpening craft through personal projects in React and the MERN stack.",
    ],
  },

  timeline: [
    {
      id: "t1",
      range: "2024",
      title: "Lead frontend · Next.js product",
      org: "Muzii · Kenmark Itan",
      detail:
        "Led a team of three developers on a modern web application using Next.js: e-commerce, blog, and authentication. Frontend and UI/UX, SEO, performance, and deployment. Live work includes muzii.in and kenmarkitan.com.",
    },
    {
      id: "t2",
      range: "Early 2024",
      title: "E‑commerce & marketing sites",
      org: "Client builds",
      detail:
        "E-commerce and Next.js projects for pharma, bookings, and digital agency sites—including omarunpharma.com, redesign-bookings.gosmaaash.com, and digitalabs.in.",
    },
    {
      id: "t3",
      range: "2023",
      title: "Personal projects",
      org: "Independent",
      detail:
        "News app, Netflix clone with Firebase, text manipulation app, notebook MERN app, and more. Deployed demos on Netlify and subdomains such as textmanipulation.amitjaiswar.in and notes.amitjaiswar.in.",
    },
  ] satisfies TimelineEntry[],

  contactSection: {
    eyebrow: "Contact",
    title: "GET IN TOUCH",
    subtitle:
      "Questions about roles or freelance work—use email or phone. The form below is a presentational preview (no backend yet).",
  },

  contact: {
    blurb:
      "I am always open to exciting projects, collaboration opportunities, or a friendly chat about web development. If you are looking for a dedicated developer or have a project in mind, reach out.",
    email: "amitjaiswar1502@gmail.com",
    phone: "+91 7276783325",
    availability: "Mumbai / Remote",
    socials: [
      {
        id: "gh",
        label: "GitHub",
        href: "https://github.com/amitjaiswar1502/",
      },
      {
        id: "li",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/amit-jaiswar-a45678102/",
      },
    ] satisfies SocialLink[],
  },

  footer: {
    notice: "© 2026 Amit Jaiswar. All rights reserved.",
    links: [
      { href: "#hero", label: "Top" },
      { href: "#contact", label: "Contact" },
    ] satisfies NavItem[],
  },
} as const;
