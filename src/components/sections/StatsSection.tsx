// components/sections/StatsSection.tsx
'use client'

import { Typography } from "../ui/Typography"


const stats = [
  {
    number: '70+',
    label: 'projects launched for founders across AI, SaaS and fintech',
    icon: '✓',
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
  },
  {
    number: '$13.1M',
    label: 'Client revenue impacted through our digital solutions',
    icon: '●',
    color: 'text-primary',
    bgColor: 'bg-orange-100',
  },
  {
    number: '100%',
    label: 'We build long-term partnerships through results and satisfaction',
    icon: '◆',
    color: 'text-green-500',
    bgColor: 'bg-green-100',
  },
  {
    number: '4-8 weeks',
    label: 'From brief to live in weeks, without 6-month agency timelines.',
    icon: '{}',
    color: 'text-black',
    bgColor: 'bg-gray-200',
  },
]

export function StatsSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Typography variant="title-2" as="h2" className="mb-4">
            A few numbers behind the work we deliver
          </Typography>
          <Typography variant="subtitle" className="text-muted-foreground max-w-3xl mx-auto">
            These numbers are more than just milestones. They represent the strength of our connections, the consistency of our work, and the real-world impact we help create for you.
          </Typography>
        </div>
        
        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} />
          ))}
        </div>
        
        {/* Testimonial */}
        <div className="max-w-4xl mx-auto text-center">
          <Typography variant="title-2" as="blockquote" className="mb-6 leading-relaxed">
            &quot;Building payment infrastructure that&apos;s both secure and user-friendly is incredibly challenging. The team delivered a dashboard that meets the strictest compliance requirements while feeling effortless to use.&quot;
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
  )
}

/**
 * Stat Card Component
 */
interface StatCardProps {
  number: string
  label: string
  icon: string
  color: string
  bgColor: string
}

function StatCard({ number, label, icon, color, bgColor }: StatCardProps) {
  return (
    <div className="relative text-center group">
      {/* Icon Badge */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center ${color} text-xl font-bold`}>
          {icon}
        </div>
      </div>
      
      {/* Number */}
      <div className="pt-12 mb-4">
        <Typography 
          variant="title-1" 
          className={`${color} font-black text-5xl lg:text-6xl`}
        >
          {number}
        </Typography>
      </div>
      
      {/* Label */}
      <Typography 
        variant="body" 
        className={`${color.replace('text-', 'text-')} leading-relaxed`}
      >
        {label}
      </Typography>
    </div>
  )
}

/**
 * Design Notes:
 * - 4 columns on desktop, 2 on tablet, 1 on mobile
 * - Each stat has colored icon, number, and description
 * - Colors: blue, orange, green, black
 * - Testimonial below with pagination dots
 * - Large numbers (52px-64px) with custom colors
 */