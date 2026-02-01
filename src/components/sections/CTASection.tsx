// components/sections/CTASection.tsx
"use client";

import { Typography } from "../ui/Typography";
import Image from "next/image";

export function CTASection() {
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

        {/* Calendar Widget Placeholder */}
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center min-h-100"> 

          <Image src={"/images/calendly-image.svg"} alt="calendly"  width={1000} height={1000} />
          </div>
          {/* <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
            {/* Calendar Embed Container */}
          {/* <div id="calendly-embed" className="min-h-[600px]">
              {/* 
                REPLACE THIS WITH YOUR ACTUAL CALENDAR WIDGET
                
                Popular calendar options:
                1. Calendly: https://calendly.com
                2. Cal.com: https://cal.com
                3. TidyCal: https://tidycal.com
                
                Example Calendly Embed:
                <div 
                  className="calendly-inline-widget" 
                  data-url="https://calendly.com/your-link"
                  style={{ minWidth: '320px', height: '700px' }}
                />
                
                Don't forget to add the Calendly script to your layout:
                <script src="https://assets.calendly.com/assets/external/widget.js" async />
              */}

          {/* Placeholder Content */}

          {/*
               

              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-32 h-32 mb-6 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-6xl">📅</span>
                </div>
                <Typography variant="title-3" className="mb-3">
                  Calendar Widget Goes Here
                </Typography>
                <Typography variant="body" className="text-muted-foreground max-w-md">
                  Replace this section with your Calendly, Cal.com, or TidyCal embed code.
                </Typography>
              </div>
            </div> 
          </div> */}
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
