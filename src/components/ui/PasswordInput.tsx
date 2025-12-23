// src/components/forms/PasswordInput/PasswordInput.tsx
import React, { useState, forwardRef } from "react";
import { Eye, EyeClosed, CheckCircle } from "@solar-icons/react";
import { PasswordInputProps, PasswordStrengthCheck } from "@/lib/types/auth.types";

const getPasswordStrength = (password: string): PasswordStrengthCheck => ({
  lowercase: /[a-z]/.test(password),
  uppercase: /[A-Z]/.test(password),
  numbers: /\d/.test(password),
  length: password.length >= 8,
});

const PasswordStrengthIndicator: React.FC<{ password: string }> = ({ password }) => {
  const checks = getPasswordStrength(password);

  // Check if all requirements are met
  const allRequirementsMet = Object.values(checks).every(Boolean);

  // Don't show indicators if all requirements are satisfied
  if (allRequirementsMet) {
    return null;
  }

  const indicators = [
    { key: "lowercase", label: "Lowercase characters", met: checks.lowercase },
    { key: "uppercase", label: "Uppercase characters", met: checks.uppercase },
    { key: "numbers", label: "Numbers", met: checks.numbers },
    { key: "length", label: "8 characters minimum", met: checks.length },
  ];

  return (
    <div className="mb-4 mt-2 space-y-2">
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        {indicators.map(({ key, label, met }) => (
          <div key={key} className="flex items-center text-sm">
            <CheckCircle className={`w-4 h-4 mr-2 ${met ? "text-green-500" : "text-gray-300"}`} />
            <span className={met ? "text-green-700" : "text-gray-500"}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      label,
      error = "",
      value = "",
      showStrengthIndicator = false,
      className = "",
      disabled = false,
      onChange,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);

    const baseClasses =
      "w-full px-3 py-3 pr-10 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all duration-200";

    const stateClasses = error ? "border-red-300 focus:ring-red-500" : "border-gray-200 focus:ring-green-500";

    const disabledClasses = disabled ? "bg-gray-100 cursor-not-allowed" : "";

    const classes = `
    ${baseClasses}
    ${stateClasses}
    ${disabledClasses}
    ${className}
  `
      .trim()
      .replace(/\s+/g, " ");

    return (
      <div className="mb-4">
        {label && <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>}
        <div className="relative">
          <input
            ref={ref}
            type={showPassword ? "text" : "password"}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className={classes}
            {...props}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeClosed className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        {showStrengthIndicator && value && <PasswordStrengthIndicator password={value as string} />}

        {error && (
          <p className="text-red-500 text-sm mt-1" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
