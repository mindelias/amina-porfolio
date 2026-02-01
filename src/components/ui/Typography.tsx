import React from 'react';
import { cn } from '@/lib/utils';



type TypographyVariant =
  | 'title-1'      // 52px, 600 - Hero titles
  | 'title-2'      // 40px, 500 - Section headings
  | 'title-3'      // 24px, 600 - Subsection headings
  | 'nav-title'    // 18px, 600 - Navigation titles
  | 'subtitle'     // 16px, 500 - Descriptions
  | 'body'         // 14px, 400 - Regular text
  | 'body-small'   // 12px, 400
  | 'body-large'   // 20px, 400
  | 'body-medium'  // 14px, 500 - Emphasis text
  | 'caption'      // 12px, 400 - Small text
  | 'button'   // 14px, 600 - Button text
  | 'input-label' // 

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
  onClick?: React.MouseEventHandler<HTMLLabelElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLLabelElement>;
  onKeyUp?: React.KeyboardEventHandler<HTMLLabelElement>;
  onMouseEnter?: React.MouseEventHandler<HTMLLabelElement>;
  onMouseLeave?: React.MouseEventHandler<HTMLLabelElement>;
  onFocus?: React.FocusEventHandler<HTMLLabelElement>;
  onBlur?: React.FocusEventHandler<HTMLLabelElement>;
  [key: string]: unknown;
}

// Props for heading elements
interface HeadingTypographyProps extends BaseTypographyProps {
  as: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'a';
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
  as?: 'p' | 'span' | 'div' | 'blockquote';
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

// Map variants to CSS classes (from globals.css)
const variantStyles: Record<TypographyVariant, string> = {
  'title-1': 'text-title-1',
  'title-2': 'text-title-2',
  'title-3': 'text-title-3',
  'nav-title': 'text-nav-title',
  'subtitle': 'text-subtitle',
  'body': 'text-body',
  'body-medium': 'text-body-medium',
  'body-small': 'text-body-small',
  'body-large': 'text-body-large',
  'caption': 'text-caption',
  'button': 'text-button',
  'input-label': 'text-label'
};

// Default HTML element for each variant (semantic HTML)
const defaultElements: Record<TypographyVariant, 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'label'> = {
  'title-1': 'h1',
  'title-2': 'h2',
  'title-3': 'h3',
  'nav-title': 'span',
  'subtitle': 'p',
  'body': 'p',
  'body-medium': 'p',
  'body-small': 'p',
  'body-large': 'p',
  'caption': 'span',
  'button': 'span',
  'input-label': 'label'

};

export function Typography({
  variant,
  as,
  className,
  children,
  ...props
}: TypographyProps) {
  // Use provided 'as' or fallback to semantic default
  const Component = (as || defaultElements[variant]) as React.ElementType;
  
  return (
    <Component className={cn(variantStyles[variant], className)} {...props}>
      {children}
    </Component>
  );
}

