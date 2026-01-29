// components/sections/ProcessSection.tsx
'use client'

import { Typography } from "../ui/Typography"


const steps = [
  {
    number: '1',
    title: 'Discovery & Strategy',
    description: 'We learn more about your business and find the best design solution that fits your needs and budget.',
  },
  {
    number: '2',
    title: 'Build, test & optimize',
    description: 'We carefully build your solution, test with real users, and refine based on data and feedback to ensure everything works flawlessly.',
  },
  {
    number: '3',
    title: 'Launch & support',
    description: 'After a smooth launch, we monitor performance and provide support to ensure your product continues to deliver value over time.',
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Side - Heading */}
          <div className="sticky top-24">
            <Typography variant="title-2" as="h2" className="mb-6 leading-tight">
              Our streamlined process for lasting results
            </Typography>
            <Typography variant="subtitle" className="text-muted-foreground mb-8">
              Our three-step process keeps you informed and involved at every stage, ensuring the final result meets your goals and resonates with your audience.
            </Typography>
            <button className="btn-primary px-8 py-4 rounded-full">
              <Typography variant="button">Book a call</Typography>
            </button>
          </div>
          
          {/* Right Side - Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <ProcessStep key={index} {...step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Process Step Component
 */
interface ProcessStepProps {
  number: string
  title: string
  description: string
}

function ProcessStep({ number, title, description }: ProcessStepProps) {
  return (
    <div className="flex gap-6 group border-t pt-8">
      {/* Number Badge */}
      <div className="shrink-0">
        <div className="w-10 h-10 rounded-full border-2 border-muted-foreground/20 flex items-center justify-center bg-background group-hover:border-primary group-hover:text-primary transition-colors">
          <Typography variant="nav-title" className="font-bold">
            {number}
          </Typography>
        </div>
      </div>
      
      {/* Content */}
      <div className="flex-1 pt-2">
        <Typography variant="title-3" className="mb-3">
          {title}
        </Typography>
        <Typography variant="body" className="text-muted-foreground leading-relaxed">
          {description}
        </Typography>
      </div>
    </div>
  )
}

/**
 * Design Notes:
 * - Two-column layout: sticky heading on left, steps on right
 * - Numbers in circular badges
 * - Hover effect changes border color to primary
 * - Responsive: stacks vertically on mobile
 */