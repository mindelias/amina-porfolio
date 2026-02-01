// components/sections/ServicesSection.tsx
"use client";

import Image from "next/image";
import { Typography } from "../ui/Typography";

export function ServicesSection() {
  return (
    <section className="py-12 md:py-20 px-4 bg-background" id="services">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Typography variant="title-2" as="h2" className="mb-4">
            This is how we help ambitious companies succeed
          </Typography>
          <Typography variant="subtitle" className="text-muted-foreground    ">
            From web and mobile applications, MVP builds, AI engineering, <br /> software development. We do it all.
          </Typography>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Row 1: Large (2 cols) + Small (1 col) */}
          <ServiceCard imageSrc="/images/services/web-apps.svg" alt="Websites & Web apps" colSpan="lg:col-span-2" />
          <ServiceCard imageSrc="/images/services/mobile-apps.svg" alt="Mobile apps" colSpan="lg:col-span-1" />

          {/* Row 2: Small (1 col) + Large (2 cols) */}
          <APIIntegrationsCard />
          <ServiceCard imageSrc="/images/services/ai-automation.svg" alt="AI & Automation" colSpan="lg:col-span-2" />
        </div>
      </div>
    </section>
  );
}

/**
 * Service Card Component
 */
interface ServiceCardProps {
  imageSrc: string;
  alt: string;
  colSpan: string;
}

function ServiceCard({ imageSrc, alt, colSpan }: ServiceCardProps) {
  return (
    <div className={`${colSpan} rounded-3xl overflow-hidden`}>
      <div className="relative w-full h-70 md:h-90 ">
        <Image
          src={imageSrc}
          alt={alt}
          fill
          className="object-cover md:object-contain"
          // sizes="(max-width: 1024px) 100vw, 66vw"
        />
      </div>
    </div>
  );
}

function APIIntegrationsCard() {
  const apiIcons = [
    "/icons/api-integration/google.svg",
    "/icons/api-integration/twilio.svg",
    "/icons/api-integration/hubspot.svg",
    "/icons/api-integration/sendgrid.svg",
    "/icons/api-integration/crypto.svg",
    "/icons/api-integration/slack.svg",
    "/icons/api-integration/jira.svg",
    "/icons/api-integration/notion.svg",
    "/icons/api-integration/paystack.svg",
    "/icons/api-integration/openai.svg",
    "/icons/api-integration/flutterwave.svg",
    "/icons/api-integration/node.svg",
  ];
  const row1Icons = apiIcons.slice(0, 6);
  const row2Icons = apiIcons.slice(6, 12);

  return (
    <div className="lg:col-span-1 rounded-3xl overflow-hidden bg-primary relative  h-70 md:h-90">
      <div className="absolute top-0 left-0 right-0 p-6 lg:p-8 z-10">
        <Typography variant="title-3" className=" text-white!  mb-2">
          API integrations
        </Typography>
        <Typography variant="body" className="text-white/80!">
          We connect your systems with payment gateways, SMS services, and more.
        </Typography>
      </div>

      {/* Horizontally Scrolling Icons Container */}
      <div className="absolute inset-0 flex flex-col justify-end gap-4 pb-8 overflow-hidden">
        {/* Row 1 - Scrolling LEFT */}
        <div className="flex gap-4 px-8 animate-scroll-left">
          {/* First set */}
          {row1Icons.map((icon, index) => (
            <IconBox key={`row1-first-${index}`} icon={icon} index={index} />
          ))}

          {/* Duplicate set for seamless loop */}
          {row1Icons.map((icon, index) => (
            <IconBox key={`row1-second-${index}`} icon={icon} index={index} />
          ))}
        </div>

        {/* Row 2 - Scrolling RIGHT */}
        <div className="flex gap-4 px-8 animate-scroll-right">
          {/* First set */}
          {row2Icons.map((icon, index) => (
            <IconBox key={`row2-first-${index}`} icon={icon} index={index} />
          ))}

          {/* Duplicate set for seamless loop */}
          {row2Icons.map((icon, index) => (
            <IconBox key={`row2-second-${index}`} icon={icon} index={index} />
          ))}
        </div>

        {/* Gradient fades at left and right edges */}
        {/* <div className="absolute left-0 top-0 bottom-0 w-20 bg-linear-to-r from-primary to-transparent pointer-events-none z-10" /> */}
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-linear-to-l from-primary to-transparent pointer-events-none z-10" />
      </div>
    </div>
  );
}

function IconBox({ icon, index }: { icon: string; index: number }) {
  return (
    // <div className="shrink-0 w-16 h-16 rounded-2xl bg-linear-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/10 p-4 flex items-center justify-center">
    <div className="shrink-0 w-16 h-16 rounded-2xl bg-linear-to-br  bg-[#FB3702] p-4 flex items-center justify-center">
      <Image
        src={icon}
        alt={`Integration ${index + 1}`}
        width={48}
        height={48}
        className="object-contain brightness-0 invert"
      />
    </div>
  );
}
