import * as React from 'react';
import { cn } from '@/lib/utils';
export const fieldClass =
  'w-full rounded-xl border border-white/10 bg-white/[0.05] px-4 text-base text-foreground backdrop-blur-md transition-colors placeholder:text-muted hover:border-white/20 focus:border-accent-soft/60 focus:bg-white/[0.08] focus:outline-none aria-[invalid=true]:border-danger sm:text-sm';
export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn('h-11', fieldClass, className)} {...props} />
));
Input.displayName = 'Input';
