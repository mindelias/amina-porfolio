import type { Metadata } from "next";
import "./globals.css";
import "./animations.css";
import { Navigation } from "@/components/common/Navigation";
import { Footer } from "@/components/common/Footer";

export const metadata: Metadata = {
  title: {
    default: "Amina Shotade | Software Engineer, AI & Technical Architecture",
    template: "%s | Amina Shotade",
  },
  description:
    "Portfolio of Amina Shotade — software engineer working across backend systems, AI-enabled products, web and mobile applications, and technical architecture.",
  keywords: [
    "Amina Shotade",
    "software engineer",
    "AI engineering",
    "backend engineering",
    "technical architecture",
    "NestJS",
    "Node.js",
    "React",
    "React Native",
    "TypeScript",
  ],
  authors: [{ name: "Amina Shotade" }],
  creator: "Amina Shotade",
  openGraph: {
    title: "Amina Shotade | Software Engineer",
    description: "Engineering work across AI products, backend systems and software architecture.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Amina Shotade | Software Engineer",
    description: "Engineering work across AI products, backend systems and software architecture.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-[#080d16] text-[#eef3fb] antialiased">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
