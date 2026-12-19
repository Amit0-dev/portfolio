import type {
  HeroContent,
  NowSectionContent,
  ProjectsSectionContent,
  SiteConfig,
} from "@/src/types/portfolio";

export const siteConfig: SiteConfig = {
  brand: "ap",
  brandHref: "/",
  navLinks: [
    { label: "Projects", href: "#projects" }
  ],
};

export const heroContent: HeroContent = {
  name: "Amit Pal",
  bio: "Engineer and builder. I make things for the web and keep learning as I go.",
  avatarSrc: "/profile.png",
  avatarAlt: "Amit Pal",
  socials: [
    {
      label: "X (Twitter)",
      href: "https://x.com",
      platform: "x",
      external: true,
    },
    {
      label: "GitHub",
      href: "https://github.com",
      platform: "github",
      external: true,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      platform: "linkedin",
      external: true,
    },
    {
      label: "Email",
      href: "mailto:hello@example.com",
      platform: "email",
    },
  ],
};

export const nowSectionContent: NowSectionContent = {
  id: "now",
  title: "Things I'm currently working on",
  items: [
    {
      id: "current-one",
      title: "http protocol in typescript",
      description:
        "implementing http protocol in typescript to get a better understanding of how http works.",
      href: "https://github.com",
    },
    {
      id: "current-two",
      title: "systems & web fundamentals",
      description:
        "deep diving into TCP sockets, caching patterns, and minimal UI architecture.",
    },
  ],
};

export const projectsSectionContent: ProjectsSectionContent = {
  id: "projects",
  title: "Projects",
  items: [
    {
      id: "project-one",
      title: "vybe",
      description: "It is a music ranking platform",
      tags: ["nextJS", "express", "ws"],
      href: "https://github.com",
    },
    {
      id: "project-two",
      title: "devpulse",
      description:
        "A lightweight status tracker and webhook monitor for personal side projects.",
      tags: ["TypeScript", "Node.js", "PostgreSQL"],
      liveUrl: "https://example.com",
    },
  ],
};
