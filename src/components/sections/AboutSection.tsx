// components/sections/AboutSection.tsx
'use client'

import { useEffect, useState } from "react"
import { Typography } from "../ui/Typography"


const testimonials = [
  {
    quote: "The technical execution on this project was exceptional.",
    name: "Peter Tolulope Fajemisin",
    title: "Founder & Director - Ileero Pay"
  },
  {
    quote: "IDEA8LAB delivered our mobile app ahead of schedule with incredible attention to detail.",
    name: "Sarah Chen",
    title: "CTO - TechFlow Solutions"
  },
  {
    quote: "Their expertise in AI integration transformed our customer support system completely.",
    name: "Isreal Alagbe",
    title: "Head of Engineering - Zero AI"
  }
]


export function AboutSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length)
      }, 5000)
  
      return () => clearInterval(interval)
    }, [])
  return (
    <section className="py-20 px-4 bg-muted/30" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Side - Testimonial */}
          <div className="space-y-8">
            {/* Decorative Line */}
            <div className="flex items-center gap-4">
              <div className="h-1 w-16 bg-primary rounded-full" />
            </div>
            
            {/* Quote */}
            <Typography variant="title-3" as="blockquote" className="leading-relaxed">
              &quot;The technical execution on this <br/> project was exceptional.&quot;
            </Typography>
            
            {/* Attribution */}
            <div>
              <Typography variant="body-medium" className="mb-1">
                Peter Tolulope Fajemisin
              </Typography>
              <Typography variant="caption" className="text-muted-foreground">
                Founder & Director - Ileero Pay
              </Typography>
            </div>
          </div>
          
          {/* Right Side - Brand Statement */}
          <div className="space-y-6">
            <Typography variant="title-2" as="h2" className="leading-tight font-medium">
              We are <span className="text-primary">Idea8lab</span>, Where innovation meets precision and ideas are transformed into exceptional digital experiences that drive growth and impact
            </Typography>
          </div>
        </div>
      </div>
    </section>
  )
}
