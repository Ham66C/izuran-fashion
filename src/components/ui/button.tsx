import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 disabled:pointer-events-none disabled:opacity-45',
  {
    variants: {
      variant: {
        primary:
          'bg-forest text-cream hover:bg-forest-deep border border-forest shadow-sm',
        terracotta:
          'bg-terracotta text-cream hover:bg-terracotta-dark border border-terracotta shadow-sm',
        outline:
          'border border-charcoal/30 bg-transparent text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-cream',
        outlineLight:
          'border border-cream/40 bg-transparent text-cream hover:bg-cream hover:text-forest',
        ghost: 'text-charcoal hover:bg-charcoal/5',
        subtle: 'bg-cream-200 text-charcoal hover:bg-cream-300 border border-jute/30',
      },
      size: {
        sm: 'h-9 px-4 text-[11px]',
        md: 'h-11 px-6 text-[11px]',
        lg: 'h-13 px-8 py-4 text-xs',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = 'Button';
