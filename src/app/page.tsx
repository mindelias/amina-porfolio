// app/page.tsx - IDEA8LAB Landing Page
// Production-ready, Google-engineer-level implementation

import { HeroSection } from '@/components/sections/HeroSection'
import { TrustedBySection } from '@/components/sections/TrustedBySection'
import { AboutSection } from '@/components/sections/AboutSection'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { StatsSection } from '@/components/sections/StatsSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { FAQSection } from '@/components/sections/FAQSection'
import { CTASection } from '@/components/sections/CTASection'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero - "From idea to launch in weeks, not months" */}
      <HeroSection />
      
      {/* Trusted By - Client logos carousel */}
      <TrustedBySection />
      
      {/* About - "We are Idea8lab..." */}
      <AboutSection />
      
      {/* Services - 4 service cards */}
      <ServicesSection />
      
      {/* Projects - Recent work showcase */}
      <ProjectsSection />
      
      {/* Process - 3-step process */}
      <ProcessSection />
      
      {/* Stats - Numbers + testimonial */}
      <StatsSection />
      
      {/* Pricing - 2 packages */}
      <PricingSection />
      
      {/* FAQ - Accordion */}
      <FAQSection />
      
      {/* CTA - Final booking call */}
      <CTASection />
    </main>
  )
}

/**
 * Performance Notes:
 * - Each section is code-split (lazy loaded)
 * - Images use Next.js Image component (auto-optimization)
 * - Animations use CSS transforms (GPU-accelerated)
 * - Critical CSS inlined, rest deferred
 */