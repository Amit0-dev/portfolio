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

  ],
};

export const heroContent: HeroContent = {
  name: "Amit Pal",
  bio: "Engineer and builder. I make things for the web and keep learning as I go.",
  avatarSrc: "/profile.png",
  avatarDarkSrc: "/profile-dark.png",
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
      id: "http-protocol-typescript",
      title: "http protocol in typescript",
      description:
        "implementing http protocol in typescript to get a better understanding of how http works.",
      href: "https://github.com",
      status: "In progress",
      updatedAt: "Dec 2026",
      details: [
        "Building a minimal HTTP/1.1 parser and response serializer from raw TCP sockets to understand request framing, chunked transfer encoding, and keep-alive connections.",
        "Focusing on clean TypeScript abstractions, buffer handling, and spec-compliant header parsing without relying on Node's built-in http module.",
      ],
    },
    {
      id: "systems-web-fundamentals",
      title: "systems & web fundamentals",
      description:
        "deep diving into TCP sockets, caching patterns, and minimal UI architecture.",
      status: "Ongoing",
      updatedAt: "Dec 2026",
      details: [
        "Exploring how networking primitives, browser caching, and server rendering interact in modern web applications.",
      ],
    },
    {
      id: "realtime-ws-engine",
      title: "lightweight websocket pub-sub",
      description:
        "experimenting with room-based state syncing and backpressure handling over WebSockets.",
      href: "https://github.com",
      status: "Exploring",
      updatedAt: "Dec 2026",
      details: [
        "Designing a small message broker for low-latency room broadcasts with predictable memory usage under bursty clients.",
      ],
    },
    {
      id: "minimal-design-system",
      title: "minimal UI primitives",
      description:
        "refining accessible, dependency-free React and Tailwind components for personal tools.",
      status: "Ongoing",
      updatedAt: "Dec 2026",
      details: [
        "Iterating on typography, keyboard accessibility, and zero-flicker theme tokens.",
      ],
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
