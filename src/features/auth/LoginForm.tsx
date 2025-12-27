"use client";

import { loginSchema } from "@/lib/validation-schemas/auth-validation";
import { useSearchParams } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { Typography } from "@/components/ui/Typography";
import { CustomInput } from "@/components/ui/CustomInput";
import Link from "next/link";
import { useLogin } from "../hooks/useAuth";
import { LoginRequest } from "@/lib/types/auth.types";
import { Button } from "@/components/ui/CustomButton";
import { yupResolver } from "@hookform/resolvers/yup";
import { ROUTE_PATHS } from "@/lib/constants";

type LoginFormData = z.infer<typeof loginSchema>;

function LoginForm() {
  const searchParams = useSearchParams();
  const sessionExpired = searchParams.get("session") === "expired";
  const login = useLogin();

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    await login.mutateAsync(data as LoginRequest);
  };

  return (
    <div className="w-full">
      <Typography variant="title-1" as="h1" className="mb-2">
        Log in to your E-receipt account
      </Typography>

      {sessionExpired && (
        <div className="mt-4 p-3 bg-destructive/10 border border-destructive rounded-lg">
          <Typography variant="subtext" className="text-destructive!">
            Your session has expired. Please sign in again.
          </Typography>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-8">
        <CustomInput
          name="email"
          control={control}
          label="Email"
          type="email"
          placeholder="Enter your email"
          errorMessage={errors.email?.message}
          autoComplete="email"
          required
        />

        <div>
          <CustomInput
            name="password"
            control={control}
            label="Password"
            type="password"
            placeholder="Enter your password"
            errorMessage={errors.password?.message}
            autoComplete="current-password"
            required
          />
          <div className="mt-2 text-right">
            <Link href={ROUTE_PATHS.AUTH.FORGOT_PASSWORD} className="text-sm text-primary hover:text-primary/80 font-medium">
              Forgot password?
            </Link>
          {/* REMOVE THIS  */}
            <Link href={ROUTE_PATHS.AUTH.RESET_PASSWORD} className="text-sm text-primary hover:text-primary/80 font-medium">
              Reset password?
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isSubmitting || login.isPending}
          loadingText="Logging in..."
        >
          Log in
        </Button>
      </form>
    </div>
  );
}

export default LoginForm;
