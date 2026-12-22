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

export type MetadataType = "now" | "projects";

export type NowStatus = "current" | "done";

export interface NowMetadata {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  status: NowStatus;
}

export type ProjectStatus = "Completed" | "Paused" | "Ongoing";

export interface ProjectMetadata {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string | null;
  isHosted: boolean;
  status: ProjectStatus;
}

export interface SiteConfig {
  brand: string;
  brandHref: string;
  navLinks: NavLink[];
}
