"use client";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useForgotPassword } from "../hooks/useAuth";
import { ForgotPasswordRequest } from "@/lib/types/auth.types";
import { Button } from "@/components/ui/CustomButton";
import { ForgotPasswordSchema } from "@/lib/validation-schemas/auth-validation";
import { Typography } from "@/components/ui/Typography";
import { CustomInput } from "@/components/ui/CustomInput";
import { useRouter } from "next/navigation";
import BackNavigation from "@/components/common/BackNavigation";

const ForgotPassword = () => {
  const {
    control,

    handleSubmit,

    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(ForgotPasswordSchema),
  });
  const forgotPassword = useForgotPassword();
  const router = useRouter();

  const onSubmit = async (data: ForgotPasswordRequest) => {
    await forgotPassword.mutateAsync(data);
  };
  const goToLogin = () => {
    router.push("/login");
  };

  return (
    <>
      <BackNavigation handleNavigation={() => goToLogin()} />

      <Typography variant="title-1" as="h1" className="mb-2">
        Forgot Password{" "}
      </Typography>
      <Typography variant="subtext" as="p" className="mb-6">
        Enter your email address and we&apos;ll send you a link to reset your password{" "}
      </Typography>

      <CustomInput
        label="Email"
        type="email"
        placeholder="Enter your email address"
        name="email"
        inputContainerStyle="mb-12"
        control={control}
        errorMessage={errors.email?.message as string}
      />

      <Button
        onClick={handleSubmit(onSubmit)}
        disabled={isSubmitting || forgotPassword.isPending}
        isLoading={isSubmitting || forgotPassword.isPending}
        className="w-full"
        loadingText="Sending..."
      >
        Send reset link
      </Button>
    </>
  );
};

export default ForgotPassword;
