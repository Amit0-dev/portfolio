import Link from "next/link";
import { Container } from "@/src/components/layout/Container";
import { ThemeToggle } from "@/src/components/ui/ThemeToggle";
import type { NavLink } from "@/src/types/portfolio";

interface NavbarProps {
  brand: string;
  brandHref: string;
  links: NavLink[];
}

/**
 * Top navigation bar with brand wordmark, section links, and theme toggle.
 */
export function Navbar({ brand, brandHref, links }: NavbarProps) {
  return (
    <header className="w-full py-10">
      <Container className="flex items-center justify-between">
        <Link
          href={brandHref}
          className="text-lg font-semibold tracking-tight text-headline"
        >
          {brand}
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label="Primary navigation">
            <ul className="flex items-center gap-6">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-headline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
