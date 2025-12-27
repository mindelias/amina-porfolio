"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Typography } from "./Typography";
import { Control, Controller, FieldValues, FieldPath } from "react-hook-form";
import { Eye, EyeClosed } from "@solar-icons/react";

interface CustomInputProps<TFieldValues extends FieldValues = FieldValues> 
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name' | 'defaultValue'> {
  // Required props
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues>;
  
  // Optional UI props
  label?: string;
  errorMessage?: string;
  leftIcon?: React.ReactNode;
  
  // Style props
  inputStyles?: string;
  inputContainerStyle?: string;
  leftIconStyle?: string;
  labelStyle?: string;
  
  // State props
  isDisabled?: boolean;
}

 
export const CustomInput = <TFieldValues extends FieldValues = FieldValues>({
  // Required
  name,
  control,
  
  // Optional
  label,
  errorMessage,
  leftIcon,
  type = "text",
  placeholder,
  disabled,

  
  // Styles
  inputStyles,
  inputContainerStyle,
  leftIconStyle,
  labelStyle,
  className,
  
  // Rest of input props
  ...inputProps
}: CustomInputProps<TFieldValues>) => {
   
  const [showPassword, setShowPassword] = useState(false);
  
   
  const isPasswordField = type === "password";
  const inputType = isPasswordField && showPassword ? "text" : type;
  const hasLeftIcon = !!leftIcon;
  const hasError = !!errorMessage;
  
  // ===== STYLES =====
  const inputClasses = cn(
    // Base styles
    "flex h-11 w-full rounded-lg px-4 py-3 text-base",
    "border border-input-border bg-background",
    
    // Typography
    "text-foreground placeholder:text-muted-foreground",
    
    // Focus states
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent",
    
    // Disabled state
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-muted",
    
    // Conditional styles
    hasError && "border-destructive focus-visible:ring-destructive",
    hasLeftIcon && "pl-12",
    isPasswordField && "pr-12", // Space for eye icon
    
    // Custom styles
    inputStyles,
    className
  );
  
  const containerClasses = cn("relative w-full mb-6", inputContainerStyle);
  
  const leftIconClasses = cn(
    "absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none",
    leftIconStyle
  );
  
  const eyeIconClasses = cn(
    "absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer",
    "text-muted-foreground hover:text-foreground transition-colors"
  );
  
  // ===== RENDER =====
  return (
    <div className={containerClasses}>
      {/* Label */}
      {label && (
        <Typography 
          variant="input-label" 
          as="label"
          htmlFor={name}
          className={cn("mb-2 block", labelStyle)}
        >
          {label}
          {inputProps.required && (
            <span className="text-destructive ml-1">*</span>
          )}
        </Typography>
      )}
      
      {/* Input Container */}
      <div className="relative">
        {/* Left Icon */}
        {leftIcon && (
          <div className={leftIconClasses}>
            {leftIcon}
          </div>
        )}
        
        {/* Input Field */}
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, onBlur, value, ref } }) => (
            <input
              id={name}
              ref={ref}
              type={inputType}
              value={value ?? ''}
              onBlur={onBlur}
              onChange={onChange}
              placeholder={placeholder}
              disabled={disabled}
              className={inputClasses}
              aria-invalid={hasError}
              aria-describedby={hasError ? `${name}-error` : undefined}
              {...inputProps}
            />
          )}
        />
        
        {/* Password Toggle */}
        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={eyeIconClasses}
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={-1}
          >
            {showPassword ? (
              <Eye size={20} />
            ) : (
              <EyeClosed size={20} />
            )}
          </button>
        )}
      </div>
      
      {/* Error Message */}
      {errorMessage && (
        <p 
          id={`${name}-error`}
          className="text-destructive text-xs mt-1.5"
          role="alert"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
};

CustomInput.displayName = "CustomInput";