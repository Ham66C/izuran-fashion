import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] border',
  {
    variants: {
      variant: {
        default: 'bg-cream-200/90 text-charcoal border-jute/40',
        forest: 'bg-forest text-cream border-forest',
        terracotta: 'bg-terracotta text-cream border-terracotta',
        outline: 'bg-transparent text-charcoal-muted border-charcoal/20',
        prototype: 'bg-cream/90 text-charcoal-muted border-jute/50 backdrop-blur-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export const Badge: React.FC<BadgeProps> = ({ className, variant, ...props }) => (
  <span className={cn(badgeVariants({ variant }), className)} {...props} />
);
