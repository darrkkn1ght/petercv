import type { Metadata } from "next";
import {
  Syne,
  Big_Shoulders,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import EditorialEntrance from "@/components/EditorialEntrance";
import ScrollProgress from "@/components/ScrollProgress";
import MagneticCursor from "@/components/MagneticCursor";
import { siteConfig } from "@/data/site";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const bigShoulders = Big_Shoulders({
  variable: "--font-poster",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} — ${siteConfig.title}`,
    template: `%s · ${siteConfig.shortName}`,
  },
  description: siteConfig.tagline,
  keywords: [
    "Adewale Peter Tomiwa",
    "Full-Stack Product Engineer",
    "Next.js",
    "React",
    "TypeScript",
    "SaaS Engineering",
    "PostgreSQL",
    "Supabase",
    "Software Engineer Nigeria",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.tagline,
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.tagline,
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('ap-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
    if (!sessionStorage.getItem('ap-cinema-entrance-v6')) {
      document.documentElement.setAttribute('data-intro', 'active');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className={`${syne.variable} ${bigShoulders.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} min-h-screen flex flex-col antialiased`}
      >
        <div id="ap-intro-shield" aria-hidden="true" />
        <ThemeProvider>
          <EditorialEntrance />
          <ScrollProgress />
          <MagneticCursor />
          <Navbar />
          <CommandPalette />
          <div className="flex-1">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
