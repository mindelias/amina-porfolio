"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, Controller } from "react-hook-form";
import { useResetPassword } from "../hooks/useAuth";
import { passwordResetSchema } from "@/lib/validation-schemas/auth-validation";
import { ResetPasswordRequest } from "@/lib/types/auth.types";
import { Typography } from "@/components/ui/Typography";
import PasswordInput from "@/components/ui/PasswordInput";
import { Button } from "@/components/ui/CustomButton";
 
const ResetPassword = () => {
  const { isPending, mutateAsync } = useResetPassword();

  const {
    control: passwordControl,
    handleSubmit: handlePasswordSubmit,

    formState: { errors: passwordErrors, isSubmitting: loading },
  } = useForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
      // otp: formData.verificationCode,
    },
    resolver: yupResolver(passwordResetSchema),
  });

  const onSubmit = async (data: ResetPasswordRequest) => {
    await mutateAsync(data);
  };
  // const handleResetPassword = async (formValues: PasswordResetPayload) => {
  //   try {
  //     const payload = {
  //       password: formValues.password,
  //       confirmPassword: formValues.confirmPassword,
  //       otp: formData.verificationCode!,
  //     };

  //     const result = await authAPI.resetPassword(payload);

  //     if (result.data && result.data.isSuccessful) {
  //       toast.success("Password reset successful");
  //       goToLogin();
  //     } else {
  //       toast.error("Failed to reset password. Please try again.");
  //     }
  //   } catch (error: any) {
  //     const errorMessage = error.data?.message || error.message;
  //     toast.error(errorMessage || "Failed to reset password. Please try again.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <>
      {/* <BackNavigation handleNavigation={() => goToLogin()} /> */}
       

       
      <Typography variant="title-1" as="h1" className="mb-2">
        Reset your password
      </Typography>
       

      <Controller
        name="password"
        control={passwordControl}
        render={({ field }) => (
          <PasswordInput
            label="Password"
            placeholder="Enter  your new password"
            error={passwordErrors.password?.message}
            showStrengthIndicator
            {...field}
          />
        )}
      />

      <Controller
        name="confirmPassword"
        control={passwordControl}
        render={({ field }) => (
          <PasswordInput
            label="Confirm password"
            placeholder="Retype new password"
            error={passwordErrors.confirmPassword?.message}
            {...field}
          />
        )}
      />

      <Button
        onClick={handlePasswordSubmit(onSubmit)}
        disabled={isPending || loading}
        isLoading={isPending || loading}
        className="w-full"
      >
        Reset Password
      </Button>
    </>
  );
};

export default ResetPassword;
