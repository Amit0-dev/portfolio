import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/src/components/layout/Footer";
import { Navbar } from "@/src/components/layout/Navbar";
import { heroContent, siteConfig } from "@/src/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark");}}catch(e){}})();`;

const SITE_DESCRIPTION = "Personal portfolio of Amit Pal.";

export const metadata: Metadata = {
  title: {
    default: heroContent.name,
    template: `%s | ${heroContent.name}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: heroContent.name,
    title: heroContent.name,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: heroContent.name,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-headline font-sans selection:bg-headline selection:text-background">
        <Navbar
          brand={siteConfig.brand}
          brandHref={siteConfig.brandHref}
          links={siteConfig.navLinks}
        />
        <main className="flex-1">{children}</main>
        <Footer authorName={heroContent.name} socials={heroContent.socials} />
      </body>
    </html>
  );
}
