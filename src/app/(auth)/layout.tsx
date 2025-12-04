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
    layout: "single",
    centerContent: true,
  },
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
    <div className="max-h-screen grid lg:grid-cols-2">
      {/* Left side - Form */}
      <div className="flex flex-col bg-background">
        {/* Logo */}
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-2">
            <Image src="/images/logo.png" alt="logo" width={40} height={40} />
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>

      {/* Right side - Promo (hidden on mobile) */}
      {config.showPromo && (
        <div className="hidden  h-[98vh] rounded-2xl lg:flex flex-col bg-light-green p-12 relative overflow-hidden">
          {/* Promo content */}

          <div className="flex-1 flex flex-col items-center justify-center relative z-10">
            {/* Title */}
            <Typography variant="title-1">{config.promoTitle}</Typography>

            {/* Mock receipt card */}
            <div className="w-full max-w-sm mt-8   relative">
              <Image
                src="/images/auth-layout-image.svg"
                alt="layout-decorative image"
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Decorative receipt icon */}
          <div className="absolute bottom-8 right-8 opacity-20">
            <div className="w-32 h-32 bg-primary/30 rounded-2xl transform rotate-12"></div>
          </div>

          {/* Footer */}
          <div className="relative z-10 text-center mt-8">
            <p className="text-sm text-foreground/60">
              Powered by: <span className="font-medium text-foreground">FAAN Tech</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
