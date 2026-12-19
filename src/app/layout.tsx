import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/src/components/layout/Navbar";
import { siteConfig } from "@/src/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amit Pal",
  description: "Personal portfolio of Amit Pal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-headline font-sans selection:bg-headline selection:text-background">
        <Navbar
          brand={siteConfig.brand}
          brandHref={siteConfig.brandHref}
          links={siteConfig.navLinks}
        />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
