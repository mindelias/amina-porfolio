// components/sections/StatsSection.tsx
"use client";

import { Typography } from "../ui/Typography";
import Image from "next/image";

const stats = [
  {
    number: "70+",
    label: "projects launched for founders across AI, SaaS and fintech",
    iconSrc: "/images/stats/tick-01.svg",
    color: "text-blue-400",
    iconWrapColor: "bg-blue-400",
    bgColor: "bg-blue-50",
  },
  {
    number: "$13.1M",
    label: "Client revenue impacted through our digital solutions",
    iconSrc: "/images/stats/coins-dollar.svg",
    color: "text-primary",
    iconWrapColor: "bg-primary",
    bgColor: "bg-red-50",
  },
  {
    number: "100%",
    label: "We build long-term partnerships through results and satisfaction",
    iconSrc: "/images/stats/honour-star.svg",
    color: "text-green-500",
    iconWrapColor: "bg-green-500",
    bgColor: "bg-green-50",
  },
  {
    number: "4-8",
    label: "From brief to live in weeks, without 6-month agency timelines.",
    iconSrc: "/images/stats/code.svg",
    color: "text-black",
    iconWrapColor: "bg-black",
    bgColor: "bg-gray-100",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-[90%] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Typography variant="title-2" as="h2" className="mb-4">
            A few numbers behind <br /> the work we deliver
          </Typography>
          <Typography variant="subtitle" className="text-muted-foreground max-w-3xl mx-auto">
            These numbers are more than just milestones. They represent the strength of our connections, the consistency
            of our work, and the real-world impact we help create for you.
          </Typography>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} index={index} />
          ))}
        </div>

        {/* Testimonial */}
        <div className="max-w-4xl mx-auto text-center">
          <Typography variant="title-2" as="blockquote" className="mb-6 font-medium leading-relaxed">
            &quot;Building payment infrastructure that&apos;s both secure and user-friendly is incredibly challenging.
            The team delivered a dashboard that meets the strictest compliance requirements while feeling effortless to
            use.&quot;
          </Typography>
          <Typography variant="body" className="text-muted-foreground">
            CTO - Withcapera
          </Typography>

          {/* Pagination Dots */}
          <div className="flex gap-2 justify-center mt-8">
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-2 h-2 rounded-full bg-muted" />
            <div className="w-8 h-2 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Stat Card Component
 */
interface StatCardProps {
  number: string;
  label: string;
  iconSrc: string;
  color: string;
  iconWrapColor: string;
  bgColor: string;
  index: number;
}

function StatCard({ number, label, index, iconSrc, color, iconWrapColor, bgColor }: StatCardProps) {
  return (
    <div className={`relative rounded-2xl p-6 ${bgColor} `}>
      {/* Icon Badge */}
      <div className="absolute top-5 right-4 ">
        <div
          className={`w-12 h-12 rounded-full ${iconWrapColor} flex items-center justify-center ${color} text-xl font-bold`}
        >
          <Image src={iconSrc} alt={`Stats ${index + 1}`} width={20} height={20} className="object-contain" />
        </div>
      </div>

      {/* Number */}
      <div className="pt-10 mt-6 mb-10">
        <Typography variant="title-3" className={`${color}  leading-relaxed  text-5xl font-semibold lg:text-6xl`}>
          {number}
          {number === '4-8' ? <span className="text-2xl">weeks</span> : null}
        </Typography>
      </div>

      {/* Label */}
      <Typography variant="body" className={`${color.replace("text-", "text-")} leading-relaxed`}>
        {label}
      </Typography>
    </div>
  );
}
