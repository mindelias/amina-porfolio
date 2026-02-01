// components/sections/TrustedBySection.tsx
"use client";

import Image from "next/image";
import { Typography } from "../ui/Typography";

const clients = [
  { name: "Capera", logo: "/images/clients/icons/capera-logo.svg" },
  { name: "Indeed", logo: "/images/clients/icons/indeed.svg" },
  { name: "Trips", logo: "/images/clients/icons/Trips.svg" },
  { name: "Seamfix", logo: "/images/clients/icons/Seamfix.svg" },
  { name: "Zero AI", logo: "/images/clients/icons/zero-ai-logo.svg" },
  { name: "Linkify", logo: "/images/clients/icons/linkify-logo.svg" },
  { name: "Ileero", logo: "/images/clients/icons/ileero.svg" },
];

export function TrustedBySection() {
  return (
    <section className="py-12 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <Typography variant="subtitle" className="text-center text-muted-foreground mb-8">
          Trusted by 50+ startups across AI, SaaS, and fintech.
        </Typography>

        {/* Logo Carousel */}
        <div className="relative overflow-scroll no-scrollbar flex items-center  ">
          {/* Gradient Overlays for smooth fade */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

          {/* Scrolling Container */}
          <div className="flex  justify-center gap-6  ">
            {/* First set of logos */}
            {clients.map((client, index) => (
              <LogoItem key={`first-${index}`} {...client} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Logo Item Component
 */
interface LogoItemProps {
  name: string;
  logo: string;
}

function LogoItem({ name, logo }: LogoItemProps) {
  return (
    <div className="shrink-0 flex items-center justify-center h-16 min-w-37.5 grayscale hover:grayscale-0 transition-all duration-300   hover:opacity-100">
      <Image src={logo} alt={`${name} logo`} width={100} height={60} color="#000000" className="object-contain" />
    </div>
  );
}

/**
 * NOTES FOR REPLACEMENT:
 *
 * Logo Paths to Replace:
 * 1. /images/clients/capera.svg
 * 2. /images/clients/indeed.svg
 * 3. /images/clients/trips.svg
 * 4. /images/clients/seamfix.svg
 * 5. /images/clients/zero-ai.svg
 * 6. /images/clients/linkify.svg
 * 7. /images/clients/ileero.svg
 *
 * Place your logos in: public/images/clients/
 *
 * Logo Requirements:
 * - Format: SVG preferred (scalable, small file size)
 * - Fallback: PNG with transparent background
 * - Color: Black or dark gray (CSS will apply grayscale)
 * - Size: Approximately 150x60px
 * - Max file size: <50KB per logo
 *
 * CSS Animation:
 * - Auto-scrolls infinitely
 * - Smooth, seamless loop
 * - Pauses on hover (optional - add hover:pause to animate-scroll)
 */
