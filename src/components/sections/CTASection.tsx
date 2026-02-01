// components/sections/CTASection.tsx
"use client";

import { useEffect } from "react";
import { Typography } from "../ui/Typography";
import Image from "next/image";
import { APP_CONFIG } from "@/lib/constants";

export function CTASection() {
  useEffect(() => {
    // Load Calendly widget script
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script on unmount
      document.body.removeChild(script);
    };
  }, []);
  return (
    <section className="relative py-20 px-4 bg-primary overflow-hidden" id="cta">
      {/* Background Pattern (optional) */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Typography variant="title-1" className="text-white! mb-4 leading-tight">
            We transform businesses.
            <br /> Your success is next
          </Typography>
          <Typography variant="subtitle" className="text-white/90 mb-8">
            Start your project now by booking a one-on-one
            <br /> consultation with our expert.
          </Typography>
          <button className="bg-white text-primary hover:bg-white/90 px-8 py-4 rounded-full transition-colors">
            <Typography variant="button">Book an intro call</Typography>
          </button>
        </div>
        {/* Calendly Embed Container */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div
              className="calendly-inline-widget"
              data-url={`${APP_CONFIG.CALENDLY_LINK}?hide_gdpr_banner=1&primary_color=ff5020`}
              style={{ minWidth: "320px", height: "700px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * INTEGRATION INSTRUCTIONS:
 *
 * 1. CALENDLY:
 *    - Sign up at https://calendly.com
 *    - Get your scheduling link
 *    - Replace the placeholder div with:
 *      <div
 *        className="calendly-inline-widget"
 *        data-url="https://calendly.com/your-username/15min"
 *        style={{ minWidth: '320px', height: '700px' }}
 *      />
 *    - Add script to app/layout.tsx <head>:
 *      <script src="https://assets.calendly.com/assets/external/widget.js" async />
 *
 * 2. CAL.COM:
 *    - Sign up at https://cal.com
 *    - Get your embed code
 *    - Follow their embed instructions
 *    - More open-source and customizable than Calendly
 *
 * 3. TIDYCAL:
 *    - Sign up at https://tidycal.com
 *    - Get embed code
 *    - One-time payment, no monthly fees
 *
 * Design Notes:
 * - Orange background (primary color)
 * - White card with calendar
 * - Responsive padding
 * - Centered layout
 */
