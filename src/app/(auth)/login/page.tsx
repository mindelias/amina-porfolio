// app/(auth)/login/page.tsx
"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
// import { useLogin } from "@/features/auth/hooks/useAuth";
// import { FormInput } from "@/features/auth/components/FormInput";
// import { Button } from "@/features/auth/components/Button";
// import { LoginRequest } from "@/services/auth/auth.types";

// Validation schema
// const loginSchema = z.object({
//   email: z
//     .string()
//     .min(1, 'Email is required')
//     .email('Please enter a valid email address'),
//   password: z
//     .string()
//     .min(1, 'Password is required'),
// });

// type LoginFormData = z.infer<typeof loginSchema>;

function LoginForm() {
  const searchParams = useSearchParams();
  const sessionExpired = searchParams.get("session") === "expired";
  //   const login = useLogin();

  //   const {
  //     register,
  //     handleSubmit,
  //     formState: { errors, isSubmitting },
  //   } = useForm<LoginFormData>({
  //     resolver: zodResolver(loginSchema),
  //     defaultValues: {
  //       email: '',
  //       password: '',
  //     },
  //   });

  //   const onSubmit = async (data: LoginFormData) => {
  //     await login.mutateAsync(data as LoginRequest);
  //   };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Log in to your E-receipt account</h1>
        {sessionExpired && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">Your session has expired. Please sign in again.</p>
          </div>
        )}
      </div>

      {/* Form */}
      {/* <form onSubmit={handleSubmit(onSubmit)} className="space-y-5"> */}
      <form className="space-y-5">
        {/* <FormInput
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="Enter your email"
          error={errors.email?.message}
          {...register('email')}
          required
        /> */}
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />

        {/* <div>
          <FormInput
            label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register('password')}
            required
          />
          <div className="mt-2 text-right">
            <Link
              href="/forgot-password"
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
            >
              Forgot password?
            </Link>
          </div>
        </div> */}

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-lg font-medium"
        >
          Log in
        </button>
        {/* <Button
          type="submit"
          fullWidth
          loadingText="Logging in..."
          className="!bg-emerald-600 hover:!bg-emerald-700 !py-3"
        >
          Log in
        </Button> */}
      </form>
    </div>
  );
}

// Wrap in Suspense for useSearchParams
export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}
