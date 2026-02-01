// components/sections/AboutSection.tsx
'use client'

import { Typography } from "../ui/Typography"


export function AboutSection() {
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

/**
 * Design Notes:
 * - Two-column layout on desktop
 * - Stacks vertically on mobile
 * - Orange accent on "Idea8lab"
 * - Subtle background (muted/30)
 * - Large readable text (title-2 = 40px)
 */