import { PasswordStrengthCheck } from "../types/auth.types";
import { z } from 'zod';
  
export const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
});


 
export const getPasswordStrength = (password: string): PasswordStrengthCheck => {
  return {
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    numbers: /\d/.test(password),
    length: password.length >= 8
  };
};

export const isPasswordStrong = (password: string): boolean => {
  const checks = getPasswordStrength(password);
  return Object.values(checks).every(Boolean);
};

export const validateVerificationCode = (code: string): boolean => {
  return /^\d{6}$/.test(code);
};

export const formatMeterNumber = (meterNumber: string): string => {
  // Format meter number for display (add spaces, dashes, etc.)
  return meterNumber.replace(/(\d{4})(\d{4})(\d{4})/, '$1-$2-$3');
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};




export const ForgotPasswordSchema = z.object({
  email: z.string()
    .email("Enter a valid email")
     
})

// export const  passwordResetSchema = z.object({
//   password: z
//     .string()
     
//     .min(8, "Password must be at least 8 characters")
//     .matches(
//       /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
//       "Password must contain uppercase, lowercase, number and special character"
//     )
//     .test(
//       "not-same-as-current",
//       "New password must be different from current password",
//       function (value) {
//         return value !== this.parent.currentPassword;
//       }
//     ),
//   confirmPassword: Yup
//     .string()
//     .required("Please retype your new password")
//     .oneOf([Yup.ref("password")], "Passwords must match"),

//     otp: Yup
//     .string()
//     .required("Verification code is required")
//     .min(6, "Verification code must be 6 digits")
// });