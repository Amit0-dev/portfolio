export interface NavLink {
  label: string;
  href: string;
}

export type SocialPlatform = "x" | "github" | "linkedin" | "email";

export interface SocialLink {
  label: string;
  href: string;
  platform: SocialPlatform;
  external?: boolean;
}

export interface HeroContent {
  name: string;
  bio: string;
  avatarSrc: string;
  avatarDarkSrc?: string;
  avatarAlt: string;
  socials: SocialLink[];
}

export interface NowItem {
  id: string;
  title: string;
  description: string;
  href?: string;
  status?: string;
  updatedAt?: string;
  details?: string[];
}

export type ProjectStatus = "Completed" | "Paused" | "Ongoing";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags?: string[];
  href?: string;
  githubUrl?: string;
  liveUrl?: string;
  isHosted?: boolean;
  status?: ProjectStatus;
}

export interface NowSectionContent {
  id: string;
  title: string;
  items: NowItem[];
}

export interface ProjectsSectionContent {
  id: string;
  title: string;
  items: ProjectItem[];
}

export interface SiteConfig {
  brand: string;
  brandHref: string;
  navLinks: NavLink[];
}
