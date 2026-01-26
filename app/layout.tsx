import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/PageTransition";
import dynamic from "next/dynamic";

const WelcomeScene = dynamic(() => import('@/components/WelcomeScene'), { ssr: false });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adewale Peter | Front-End Engineer",
  description: "Portfolio of Adewale Peter - Front-End Engineer specializing in React, React Native, and creative web experiences.",
  openGraph: {
    title: "Adewale Peter | Front-End Engineer",
    description: "Portfolio showcasing premium web and mobile applications",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Global 3D Background */}
        <WelcomeScene />

        <Navbar />

        <PageTransition>
          {children}
        </PageTransition>
      </body>
    </html>
  );
}
