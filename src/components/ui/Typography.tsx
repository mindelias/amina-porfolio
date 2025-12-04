import React, { JSX } from 'react';
import { cn } from '@/lib/utils';

/* ========================================
   TYPOGRAPHY COMPONENT
   Supports all HTML events: onClick, onKeyDown, etc.
   ======================================== */

type TypographyVariant =
  | 'body'
  | 'nav-active'
  | 'nav-inactive'
  | 'title-1'
  | 'title-2'
  | 'title-3-greeting'
  | 'title-3-name'
  | 'input-label'
  | 'subtext'
  | 'status-active'
  | 'status-inactive'
  | 'status-pending';

// Base props
interface BaseTypographyProps {
  variant: TypographyVariant;
  children: React.ReactNode;
  className?: string;
}

// Props when as="label" - includes htmlFor + all label attributes
interface LabelTypographyProps extends BaseTypographyProps {
  as: 'label';
  htmlFor?: string;
  // All label HTML attributes and events
  onClick?: React.MouseEventHandler<HTMLLabelElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLLabelElement>;
  onKeyUp?: React.KeyboardEventHandler<HTMLLabelElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLLabelElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLLabelElement>;
  onFocus?: React.FocusEventHandler<HTMLLabelElement>;
  onBlur?: React.FocusEventHandler<HTMLLabelElement>;
  // Add any other attributes you need
  [key: string]: unknown; // Allows all other HTML attributes
}

// Props for heading elements
interface HeadingTypographyProps extends BaseTypographyProps {
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  // All heading HTML attributes and events
  onClick?: React.MouseEventHandler<HTMLHeadingElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLHeadingElement>;
  onKeyUp?: React.KeyboardEventHandler<HTMLHeadingElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLHeadingElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLHeadingElement>;
  onFocus?: React.FocusEventHandler<HTMLHeadingElement>;
  onBlur?: React.FocusEventHandler<HTMLHeadingElement>;
  [key: string]: unknown;
}

// Props for other elements (p, span, div)
interface OtherTypographyProps extends BaseTypographyProps {
  as?: 'p' | 'span' | 'div';
  // All HTML attributes and events
  onClick?: React.MouseEventHandler<HTMLElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
  onKeyUp?: React.KeyboardEventHandler<HTMLElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLElement>;
  onFocus?: React.FocusEventHandler<HTMLElement>;
  onBlur?: React.FocusEventHandler<HTMLElement>;
  [key: string]: unknown;
}

// Combined type
type TypographyProps = LabelTypographyProps | HeadingTypographyProps | OtherTypographyProps;

const variantStyles: Record<TypographyVariant, string> = {
  'body': 'text-body',
  'nav-active': 'text-nav-active',
  'nav-inactive': 'text-nav-inactive',
  'title-1': 'text-title-1',
  'title-2': 'text-title-2',
  'title-3-greeting': 'text-title-3-muted',
  'title-3-name': 'text-title-3',
  'input-label': 'text-label',
  'subtext': 'text-subtext',
  'status-active': 'text-status-active',
  'status-inactive': 'text-status-inactive',
  'status-pending': 'text-status-pending',
};

export function Typography({
  variant,
  as = 'p',
  className,
  children,
  ...props
}: TypographyProps) {
  const Component = as as React.ElementType;
  
  return (
    <Component className={cn(variantStyles[variant], className)} {...props}>
      {children}
    </Component>
  );
}