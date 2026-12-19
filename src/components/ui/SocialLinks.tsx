import { SmartLink } from "@/src/components/ui/SmartLink";
import { SocialIcon } from "@/src/components/ui/SocialIcon";
import type { SocialLink } from "@/src/types/portfolio";

interface SocialLinksProps {
  links: SocialLink[];
  id?: string;
  className?: string;
}

/**
 * Horizontal list of accessible social and contact icon links.
 */
export function SocialLinks({ links, id, className = "" }: SocialLinksProps) {
  const linkClasses =
    "inline-flex items-center justify-center text-muted transition-colors hover:text-headline";

  return (
    <nav
      id={id}
      aria-label="Social and contact links"
      className={`flex flex-wrap items-center gap-4 ${className}`.trim()}
    >
      {links.map((item) => (
        <SmartLink
          key={item.label}
          href={item.href}
          ariaLabel={item.label}
          title={item.label}
          className={linkClasses}
        >
          <SocialIcon platform={item.platform} />
        </SmartLink>
      ))}
    </nav>
  );
}
