// components/sections/PricingSection.tsx
"use client";

import { Typography } from "../ui/Typography";

const packages = [
  {
    badge: "Foundation package",
    title: "One-off project",
    description: "Perfect for startups and small businesses getting started with digital presence",
    features: [
      "Landing page + 3-5 core pages",
      "Advanced CRM + admin dashboard",
      "Analytics + integrations",
      "5 revision round",
      "1 month post-launch support",
      "AI integration & automation",
    ],
    bgColor: "bg-muted/50",
  },
  {
    badge: "Growth package",
    title: "Monthly retainer",
    description: "For teams that need ongoing web, product, and GTM execution without hiring full-time.",
    features: [
      "Everything included in foundation package",
      "Dedicated tech team",
      "Async Slack + monthly planning call",
      "Priority turnaround on launches",
    ],
    bgColor: "bg-[#FFF7F5]",
  },
];

export function PricingSection() {
  return (
    <section className="py-20 px-4 bg-background" id="pricing">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <Typography variant="title-2" as="h2" className="mb-4">
            Partnership, not just projects
          </Typography>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <PricingCard key={index} {...pkg} />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="text-center">
          <Typography variant="body-large" className="mb-2">
            Not sure which is right? We&apos;ll recommend the best fit on the call.
          </Typography>
          <button className="text-primary hover:underline">
            <Typography variant="body-large" className="font-semibold">
              Book a call
            </Typography>
          </button>
        </div>
      </div>
    </section>
  );
}

/**
 * Pricing Card Component
 */
interface PricingCardProps {
  badge: string;
  title: string;
  bgColor: string;
  description: string;
  features: string[];
}

function PricingCard({ badge, title, description, bgColor = "bg-muted/50", features }: PricingCardProps) {
  return (
    <div
      className={`${bgColor} rounded-3xl p-8 hover:shadow-lg transition-all border border-transparent hover:border-primary/20 flex flex-col`}
    >
      {/* Badge */}
      <div className="flex-1">
        <div className="inline-block mb-6">
          <div className="px-4 py-2 bg-black text-white rounded-full">
            <Typography variant="caption" className="text-white font-medium">
              {badge}
            </Typography>
          </div>
        </div>

        {/* Title */}
        <Typography variant="title-3" as="h3" className="mb-3">
          {title}
        </Typography>

        {/* Description */}
        <Typography variant="body" className="text-muted-foreground mb-8 leading-relaxed">
          {description}
        </Typography>

        {/* What's Included Label */}
        <Typography variant="body-medium" className="mb-4 font-semibold">
          What&apos;s included:
        </Typography>

        {/* Features List */}
        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="text-primary text-xl flex-shrink-0 mt-0.5">✓</span>
              <Typography variant="body" className="flex-1">
                {feature}
              </Typography>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Button */}
      <button className="w-full btn-primary py-4 rounded-full mt-auto">
        <Typography variant="button">Book an intro call</Typography>
      </button>
    </div>
  );
}

/**
 * Design Notes:
 * - Two equal-width cards side by side
 * - Black badge labels at top
 * - Checkmark list with primary color
 * - Full-width CTA buttons
 * - Hover effect with subtle border
 * - Responsive: stacks on mobile
 */
