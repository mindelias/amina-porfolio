import React from 'react';
import { cn } from '@/lib/utils';
import { Typography } from './Typography';


interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const CustomInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="w-full">
        {label && (
          <Typography
            variant="input-label"
            as="label"
            htmlFor={inputId}
            className="block mb-2"
          >
            {label}
            {props.required && <span className="text-destructive ml-1">*</span>}
          </Typography>
          
          
        )}

        <input
          ref={ref}
          id={inputId}
          className={cn(
            'input',
            error && 'border-destructive focus-visible:ring-destructive',
            className
          )}
          {...props}
        />

        {error && (
          <p className="mt-2 text-sm text-destructive">{error}</p>
        )}

        {helperText && !error && (
          <p className="mt-2 text-sm text-muted-foreground">{helperText}</p>
        )}
      </div>
    );
  }
);

CustomInput.displayName = 'CustomInput';
