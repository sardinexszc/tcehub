import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
export const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-[background-color,border-color,box-shadow,transform,color] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:border-white/10 disabled:bg-white/[0.04] disabled:text-muted disabled:shadow-none h-11 px-5 touch-manipulation',
  {
    variants: {
      variant: {
        default:
          'bg-accent text-accent-foreground shadow-[0_8px_30px_-8px_hsl(var(--accent)/0.7)] hover:bg-accent-strong hover:shadow-[0_10px_40px_-6px_hsl(var(--accent)/0.85)]',
        ink: 'bg-foreground text-background hover:bg-white/85',
        outline:
          'border border-white/15 bg-white/[0.05] text-foreground backdrop-blur-md hover:border-white/30 hover:bg-white/10',
        ghost: 'text-foreground hover:bg-white/[0.08]',
      },
      size: {
        default: 'h-11',
        sm: 'h-9 px-4 text-[13px]',
        icon: 'h-11 w-11 p-0',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);
export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = 'Button';
