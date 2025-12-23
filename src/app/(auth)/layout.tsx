// app/(auth)/layout.tsx
"use client";

import { usePathname } from "next/navigation";
import Image from "next/image";
import { Typography } from "@/components/ui/Typography";

// Configuration for each auth page
const authPageConfig: Record<
  string,
  {
    layout: "split" | "single";
    showPromo?: boolean;
    promoTitle?: string;
    centerContent?: boolean;
  }
> = {
  "/login": {
    layout: "split",
    showPromo: true,
    promoTitle: "Generate receipt in a few clicks",
  },
  "/register": {
    layout: "split",
    showPromo: true,
    promoTitle: "Generate receipt in a few clicks",
  },
  "/forgot-password": {
    layout: "split",
    showPromo: true,
    promoTitle: "Generate receipt in a few clicks",
  },
  "/reset-password": {
    layout: "split",
    showPromo: true,
    promoTitle: "Generate receipt in a few clicks",
  },
  "/link-sent": {
    layout: "split",
    showPromo: true,
     promoTitle: "Generate receipt in a few clicks",
  },
  // "/link-sent": {
  //   layout: "single",
  //   centerContent: true,
  // },
  "/onboarding-complete": {
    layout: "single",
    centerContent: true,
  },
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const config = authPageConfig[pathname] || authPageConfig["/login"];

  // Single screen layout (for success pages, etc.)
  if (config.layout === "single") {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <header className="p-6 md:p-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-xl font-semibold text-foreground">FAAN</span>
          </div>
        </header>

        {/* Content */}
        <main className={`flex-1 flex items-center justify-center px-6 ${config.centerContent ? "py-12" : ""}`}>
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    );
  }

  // Split screen layout (login, register, etc.)
  return (
    <div className="max-h-screen p-2 grid lg:grid-cols-2">
      {/* Left side - Form */}
      <div className="flex flex-col bg-background">
        {/* Form Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          {/* Logo */}
          <div className="min-w-md mb-5">
            <Image src="/images/logo.png" alt="FAAN Logo" width={100} height={100} className="object-contain" />
          </div>
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>

      {/* Right side - Promo (hidden on mobile) */}
      {config.showPromo && (
        <div
          className="hidden  lg:flex flex-col  rounded-3xl   relative overflow-hidden"
          style={{
            background: "linear-gradient(180deg, #E5FFF3 0%, #E5FFF3 100%)",
            maxHeight: "98vh",
          }}
        >
          {/* Promo content */}
          <div className="flex flex-col h-full">
            {/* Title */}
            <div className="mb-8   mx-auto pt-20">
              <Typography variant="title-1" className="text-left xl:max-w-xs">
                {config.promoTitle}
              </Typography>
            </div>
            {/* Spacer to push image down */}
            <div className="flex-1 " />

            {/* Dashboard Preview Image */}
            <div className="flex justify-end items-end pr-0 pb-20">
              <div className="relative" style={{ width: "530px", maxWidth: "100%" }}>
                <Image
                  src="/images/auth-layout-image.svg"
                  alt="layout-decorative image"
                  width={400}
                  height={500}
                  className="w-full h-auto"
                  priority
                />
              </div>
            </div>
          </div>

          {/* White gradient overlay at bottom (for footer readability) */}
          <div
            className="absolute bottom-0 left-0 z-30 right-0 h-62 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(229, 255, 243, 0.95) 60%, rgba(255, 255, 255, 0.00) 100%, rgba(229, 255, 243, 0.95) 90%",
            }}
          />

          {/* Decorative receipt icon */}
          <div className="absolute bottom-8 right-0 z-50">
            <Image src="/icons/decorative-reciept-icon-1.svg" alt="receipt-icon" width={100} height={100} />
          </div>
          <div className="absolute bottom-0 right-0 z-40 ">
            <Image src="/icons/decorative-reciept-icon2.svg" alt="receipt-icon" width={100} height={100} />
          </div>

          {/* Footer */}
          {/* Footer background - white/light overlay */}
          <div
            className="absolute bottom-0 left-0 right-0 h-20 z-25"
            style={{
              background: "linear-gradient(to top, rgba(255, 255, 255, 0.85), transparent)",
            }}
          />

          <div className="absolute bottom-4 left-0 right-0 z-30  text-center">
            <p className="text-sm text-foreground/60">
              Powered by: <span className="font-medium text-foreground">FAAN Tech</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
