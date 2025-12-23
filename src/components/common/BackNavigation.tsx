"use client";
import { useRouter } from "next/navigation";
import { Typography } from "../ui/Typography";
import Image from "next/image";

interface BackNavigationProps {
  handleNavigation?: () => void;
  title?: string;
  iconOnly?: boolean;
  fallbackPath?: string;
}

const BackNavigation = ({
  handleNavigation,
  title = "Back",
  iconOnly = false,
  fallbackPath = "/dashboard",
}: BackNavigationProps) => {
  const router = useRouter();

  const onClick = () => {
    if (handleNavigation) {
      // Use custom navigation if provided
      handleNavigation();
    } else {
      // Next.js equivalent of navigate(-1)
      if (typeof window !== "undefined" && window.history.length > 1) {
        router.back();
      } else {
        // Fallback if no history (e.g., direct link)
        router.push(fallbackPath);
      }
    }
  };

  return (
    <div className="flex items-center gap-2 cursor-pointe mb-8 sm:mb-12">
      <Image src="/icons/back-nav.svg" alt="Back" width={24} height={24} onClick={onClick} className="cursor-pointer" />

      {!iconOnly && <Typography variant="body">{title}</Typography>}
    </div>
  );
};

export default BackNavigation;
