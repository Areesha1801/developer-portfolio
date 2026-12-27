import type { Metadata } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import { ContactFooter } from "@/components/ContactFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SkipLink } from "@/components/SkipLink";
import { profile } from "@/content/profile";
import "./globals.css";

// Next.js downloads both fonts while building, so visitors never contact Google.
const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted-grotesk",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  // Only code uses this font, so pages without code do not download it.
  preload: false,
});

export const metadata: Metadata = {
  title: "Areesha Asif, full-stack developer",
  description: "The portfolio of Areesha Asif, full-stack developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibstedGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body id="top">
        <SkipLink />
        <SiteHeader name={profile.name} />
        <div id="content">{children}</div>
        <ContactFooter profile={profile} year={process.env.BUILD_YEAR} />
      </body>
    </html>
  );
}
