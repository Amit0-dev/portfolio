import type { HeroContent, SiteConfig } from "@/src/types/portfolio";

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