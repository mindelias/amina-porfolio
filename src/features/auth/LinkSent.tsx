"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Typography } from "@/components/ui/Typography";
import { Button } from "@/components/ui/CustomButton";

const LinkSent = () => {
    const router = useRouter();

    const goToLogin = () => {
        router.push("/login");
    }

  return (
    <div>
      <Image src="/icons/link-sent.svg" alt="Back" width={200} height={200} className="mb-8 sm:mb-12 -mt-5 -ml-6" />
      <Typography variant="title-1" as="h1" className="mb-2">
        Link Sent
      </Typography>
      <Typography variant="subtext" as="p" className="mb-6">
        We’ve sent you a link to reset your password. Please check your email
      </Typography>

      <Button variant="outline" onClick ={goToLogin}> Back to login</Button>
    </div>
  );
};

export default LinkSent;
