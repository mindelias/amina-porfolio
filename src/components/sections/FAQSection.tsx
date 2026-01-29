// components/sections/FAQSection.tsx
'use client'

import { useState } from 'react'
import { Typography } from '../ui/Typography'

const faqs = [
  {
    question: 'How fast can I see results?',
    answer: '2-8 weeks from strategy session to launch-ready. we work backwards from your deadline.',
  },
  {
    question: 'What makes you different from other agencies?',
    answer: 'We focus on speed without compromising quality. Unlike traditional agencies with 6-month timelines, we deliver in 4-8 weeks. We act as your tech co-founder, not just a vendor.',
  },
  {
    question: 'What do you need to start working together?',
    answer: 'Just a clear understanding of your goals and requirements. We handle everything from strategy to deployment, including hosting setup, domain configuration, and ongoing support.',
  },
  {
    question: 'Can you start right away?',
    answer: 'In most cases, yes! After our initial discovery call, we can typically begin work within 1-2 weeks. Our streamlined process allows us to onboard quickly while maintaining quality.',
  },
  {
    question: 'How do you price?',
    answer: 'We offer two models: One-off projects (Foundation Package) starting at $15K-25K, and Monthly Retainers (Growth Package) for ongoing work. Pricing depends on scope and complexity.',
  },
  {
    question: 'How do you communicate and manage work?',
    answer: 'We use Slack for async communication and hold weekly planning calls. You get access to our project management dashboard for real-time progress updates. Response time is typically under 24 hours.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0) // First FAQ open by default
  
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Side - Header */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <Typography variant="caption" className="text-primary uppercase tracking-wider mb-4 font-semibold">
              FAQs
            </Typography>
            <Typography variant="title-2" as="h2" className="mb-6 leading-tight">
              Answering any questions you may have.
            </Typography>
            <Typography variant="body" className="text-muted-foreground mb-8">
              Still have some unanswered questions? Get in contact with us.
            </Typography>
            <button className="btn-primary px-8 py-4 rounded-full mb-6">
              <Typography variant="button">Book a call</Typography>
            </button>
            <Typography variant="body" className="text-muted-foreground">
              or email us @email.com
            </Typography>
          </div>
          
          {/* Right Side - Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * FAQ Item Component with Accordion
 */
interface FAQItemProps {
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

function FAQItem({ question, answer, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="bg-background rounded-xl border border-muted-foreground/10 overflow-hidden transition-all">
      {/* Question Button */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
        aria-expanded={isOpen}
      >
        <Typography variant="body-medium" className="pr-4">
          {question}
        </Typography>
        <span
          className={`text-primary text-2xl flex-shrink-0 transition-transform ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      
      {/* Answer (Collapsible) */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-6 border-t border-muted-foreground/10">
          <Typography variant="body" className="text-muted-foreground leading-relaxed pt-4">
            {answer}
          </Typography>
        </div>
      </div>
    </div>
  )
}

/**
 * Design Notes:
 * - Two-column layout: sticky header on left, accordion on right
 * - First FAQ open by default
 * - Smooth expand/collapse animation
 * - Plus icon rotates to X when open
 * - Hover effect on question
 * - Accessible: keyboard navigation, ARIA attributes
 */