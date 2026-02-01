// components/sections/AboutSection.tsx
"use client";

import { useEffect, useState } from "react";
import { Typography } from "../ui/Typography";

const testimonials = [
  {
    quote: "The technical execution on this project was exceptional.",
    name: "Peter Tolulope Fajemisin",
    title: "Founder & Director - Ileero Pay",
  },
  {
    quote: "IDEA8LAB delivered our mobile app ahead of schedule with incredible attention to detail.",
    name: "Victor Akintoye",
    title: "CTO - TechFlow Solutions",
  },
  {
    quote: "Their expertise in AI integration transformed our customer support system completely.",
    name: "Isreal Alagbe",
    title: "Head of Engineering - Zero AI",
  },
];

export function AboutSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  return (
    <section className="py-12 md:py-20 px-4 bg-muted/30" id="about">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-16 items-center">
          {/* Left Side - Testimonial */}
          <div className="space-y-6 order-2 lg:order-1 col-span-1">
            {/* Pagination Dots */}

            <PaginationDot currentIndex={currentIndex} setCurrentIndex={setCurrentIndex} />

            {/* Testimonial Carousel */}
            <div className="relative min-h-40">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === currentIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  {/* Quote */}
                  <Typography variant="title-3" as="blockquote" className="leading-snug mb-4">
                    &quot;{testimonial.quote}&quot;
                  </Typography>

                  {/* Attribution */}
                  <div>
                    <Typography variant="body" className="mb-1 font-semibold">
                      {testimonial.name}
                    </Typography>
                    <Typography variant="caption" className="text-muted-foreground">
                      {testimonial.title}
                    </Typography>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Brand Statement */}
          <div className="space-y-6 col-span-2  max-w-xl ml-auto order-1 lg:order-2">
            <Typography variant="title-2" as="h2" className="leading-tight font-medium">
              We are <span className="text-primary">Idea8lab</span>, Where innovation meets precision and ideas are
              transformed into exceptional digital experiences that drive growth and impact
            </Typography>
          </div>
        </div>
      </div>
    </section>
  );
}
const PaginationDot = ({
  currentIndex,
  setCurrentIndex,
}: {
  currentIndex: number;
  setCurrentIndex: (index: number) => void;
}) => {
  return (
    <div className="flex gap-2 pt-4">
      {testimonials.map((_, index) => (
        <button
          key={index}
          onClick={() => setCurrentIndex(index)}
          className={`h-2 rounded-full transition-all ${
            index === currentIndex ? "w-8 bg-primary" : "w-6 bg-muted-foreground/30 hover:bg-muted-foreground/50"
          }`}
          aria-label={`Go to testimonial ${index + 1}`}
        />
      ))}
    </div>
  );
};
