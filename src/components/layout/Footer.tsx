import { cacheLife } from "next/cache";
import { Container } from "@/src/components/layout/Container";
import { SocialLinks } from "@/src/components/ui/SocialLinks";
import type { SocialLink } from "@/src/types/portfolio";

interface FooterProps {
  authorName: string;
  socials: SocialLink[];
}

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/**
 * Site footer with a top divider, copyright year, and social icon links.
 */
export async function Footer({ authorName, socials }: FooterProps) {
  const year = await getCurrentYear();

  return (
    <footer className="w-full">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-8">
          <p className="text-xs text-subtle">
            {year} &copy; {authorName}
          </p>

          <SocialLinks links={socials} />
        </div>
      </Container>
    </footer>
  );
}
