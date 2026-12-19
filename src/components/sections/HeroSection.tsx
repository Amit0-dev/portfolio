import { Avatar } from "@/src/components/ui/Avatar";
import { SocialLinks } from "@/src/components/ui/SocialLinks";
import type { HeroContent } from "@/src/types/portfolio";

interface HeroSectionProps {
  content: HeroContent;
}

/**
 * Portfolio hero displaying profile photo, name, intro copy, and social icons.
 */
export function HeroSection({ content }: HeroSectionProps) {
  return (
    <section aria-label="Introduction">
      <Avatar
        src={content.avatarSrc}
        darkSrc={content.avatarDarkSrc}
        alt={content.avatarAlt}
        size={120}
        preload
      />

      <h1 className="mt-4 text-xl font-semibold tracking-tight text-headline sm:text-2xl sm:leading-tight">
        {content.name}
      </h1>

      <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
        {content.bio}
      </p>

      <SocialLinks id="contact" links={content.socials} className="mt-5" />
    </section>
  );
}
