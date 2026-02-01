// components/sections/HeroSection.tsx
"use client";

import Image from "next/image";
import { Typography } from "../ui/Typography";
import { Button } from "../ui/CustomButton";
import Link from "next/link";
const projects = [
   {
    imageSrc: "/images/projects/zero-ai-lp.svg",
    title: "Zero AI",
    subtitle: "",
    width: "w-[500px]",
  },
  {
    imageSrc: "/images/projects/seamfix-1.svg",
    title: "Seamfix",
    subtitle: "",
    width: "w-[500px]",
  },
  {
    imageSrc: "/images/projects/withcapera.svg",
    title: "Withcapera",
    subtitle: "The right to an identity. The power to use it.",
    width: "w-[500px]",
  },
  {
    imageSrc: "/images/projects/seamfix-2.svg",
    title: "Seamfix",
    subtitle: "The right to an identity. The power to use it.",
    width: "w-[200px]",
  },
  {
    imageSrc: "/images/projects/trips-lp.svg",
    title: "Trips Mobile app",
    subtitle: "The right to an identity. The power to use it.",
    width: "w-[500px]",
  },
  {
    imageSrc: "/images/projects/capera-lp-move-money.svg",
    title: "With Capera",
    subtitle: "",
    width: "w-[500px]",
  },
  {
    imageSrc: "/images/projects/zero-ai-lp.svg",
    title: "Zero AI",
    subtitle: "",
    width: "w-[500px]",
  },
  {
    imageSrc: "/images/projects/capera-mobile-lp.svg",
    title: "With Capera",
    subtitle: "",
    width: "w-[300px]",
  },
  {
    imageSrc: "/images/projects/capera-lp-3.svg",
    title: "With Capera",
    subtitle: "",
    width: "w-[500px]",
  },
];

export function HeroSection() {
  return (
    <section className="relative  pt-16! md:pt-32 pb-8 md:pb-20 px-6 ">
      {/* Content Container */}
      <div className="max-w-full mx-auto text-center">
        {/* Main Heading */}
        <Typography variant="title-1" as="h1" className="mb-6 w-full md:max-w-2xl mx-auto">
          From idea to launch in weeks, not months
        </Typography>

        {/* Subheading */}
        <Typography variant="body-large" className="text-muted-foreground w-full md:max-w-2xl mx-auto">
          Building for startups & SMEs worldwide
        </Typography>

        {/* Badge/Tagline */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="text-2xl">⚡</span>
          <Typography variant="subtitle" className="text-muted-foreground">
            Fast. Professional. Scalable
          </Typography>
        </div>

        {/* CTA Buttons */}
        <div className="w-full md:max-w-2xl mx-auto flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <a href="#cta"> 
          <Button variant="primary" size="lg" className="min-w-50">
            <Typography variant="button">Book an intro call</Typography>
          </Button>
          </a>

          <Typography variant="button" as="a" href="#services" className="border-primary border text-primary p-4 rounded-full flex items-center min-w-50 justify-center hover:bg-primary/10 transition-colors"> 
             View our services 
          </Typography>
           
        </div>

        {/* Auto-Scrolling Project Carousel */}
        <div className="relative mt-16 overflow-hidden">
          {/* Gradient Overlays for smooth fade */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-background to-transparent z-10  " />
          <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-l from-background to-transparent z-10  " />
          {/* Scrolling Container */}
          <div className="flex gap-6 animate-scroll">
            {/* First set of cards */}
            {projects.map((project, index) => (
              <ProjectCard key={`first-${index}`} {...project} />
            ))}

            {/* Duplicate set for seamless loop */}
            {projects.map((project, index) => (
              <ProjectCard key={`second-${index}`} {...project} />
            ))}
 
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Project Card Component
 * Reusable card for project showcase
 */
interface ProjectCardProps {
  imageSrc: string;
  title: string;
  subtitle?: string;
  width?: string;
}

function ProjectCard({ imageSrc, title, subtitle, width = "w-[280px]" }: ProjectCardProps) {
  return (
    <div className={`relative group rounded-2xl overflow-hidden transition-all flex-shrink-0 ${width} h-[400px]`}>
      {/* Image */}
      <div className="relative w-full h-full">
        <Image src={imageSrc} alt={title} fill className="object-cover" sizes="400px" />

        {/* Gradient Overlay - Hidden by default, visible on group hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content Overlay - Hidden by default, visible on group hover */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {subtitle && (
          <Typography variant="body" className="text-white/90 mb-2">
            {subtitle}
          </Typography>
        )}
        <Typography variant="nav-title" className="text-white font-semibold">
          {title}
        </Typography>
      </div>
    </div>
  );
}

