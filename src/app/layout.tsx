import type { Metadata } from "next";
import { ToastContainer } from "react-toastify";

import "./globals.css";
import "./animations.css";
import { ReactQueryProvider } from "@/providers/ReactQueryProvider";
import { Navigation } from "@/components/common/Navigation";
import { Footer } from "@/components/common/Footer";

export const metadata: Metadata = {
  title: {
    default: "IDEA8LAB - Software Development for  Startups &  Entrepreneurs worldwide",
    template: "%s | IDEA8LAB",
  },
  description:
    "Bring your idea to life. We build web , mobile apps and AI integrations for businesses globally. Fast, reliable, and affordable software development.",
  keywords: [
    "software development",
    "web development",
    "mobile apps",
    "AI integrations",
    "AI solutions",
    "AI development",
    "tech solutions",
    "software company",
    "app development",
    "technology",
    "software services",
    "digital solutions",
    "business apps",
    "custom software development",
    "software agency",
    "full-stack development",
    "frontend development",
    "backend development",
    "cloud solutions",
    "agile development",
    "software consulting",
    "technology partner",
    "digital transformation",
    "startup tech",
    "entrepreneurs",
    "Nigeria",
    "SME",
    "startups",
    "custom software",
    "Lagos",
  ],
  authors: [{ name: "IDEA8LAB", url: "https://idea8lab.com" }],
  creator: "IDEA8LAB",
  publisher: "IDEA8LAB",

  // Open Graph for social sharing (WhatsApp, Facebook, LinkedIn)
  openGraph: {
    title: "IDEA8LAB - Software Development for  Startups & Entrepreneurs worldwide",
    description: "Bring your idea to life. We build web & mobile apps for businesses.",
    url: "https://idea8lab.com",
    siteName: "IDEA8LAB",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png", // Create this 1200x630px image
        width: 1200,
        height: 630,
        alt: "IDEA8LAB - Software Development",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "IDEA8LAB - Software Development",
    description: "Bring your idea to life. We build web & mobile apps.",
    creator: "@idea8lab",
    images: ["/og-image.png"],
  },

  // Icons
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  // Verification (add when you have them)
  // verification: {
  //   google: 'your-google-verification-code',
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Optional: Add Calendly script for booking widget */}
        {/* <script src="https://assets.calendly.com/assets/external/widget.js" async /> */}
      </head>
      <body className={`antialiased bg-background text-foreground `}>
        <Navigation />
        <ReactQueryProvider>
          <ToastContainer className="p-3 w-fit text-sm" />
          {children}
          <Footer />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
