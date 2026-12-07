'use client';
import * as React from 'react';
import * as Primitive from '@radix-ui/react-select';
import { Check, ChevronDown } from 'lucide-react';
export const Select = Primitive.Root;
export const SelectValue = Primitive.Value;
export function SelectTrigger({
  children,
  ...props
}: React.ComponentProps<typeof Primitive.Trigger>) {
  return (
    <Primitive.Trigger
      className="flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 text-sm backdrop-blur-md transition-colors hover:border-white/20 data-[state=open]:border-accent-soft/60"
      {...props}
    >
      {children}
      <Primitive.Icon>
        <ChevronDown size={16} />
      </Primitive.Icon>
    </Primitive.Trigger>
  );
}
export function SelectContent({
  children,
}: React.ComponentProps<typeof Primitive.Content>) {
  return (
    <Primitive.Portal>
      <Primitive.Content
        position="popper"
        sideOffset={6}
        className="glass-strong z-50 max-h-72 min-w-[var(--radix-select-trigger-width)] animate-fade-in overflow-hidden rounded-xl p-1"
      >
        <Primitive.Viewport>{children}</Primitive.Viewport>
      </Primitive.Content>
    </Primitive.Portal>
  );
}
export function SelectItem({
  children,
  ...props
}: React.ComponentProps<typeof Primitive.Item>) {
  return (
    <Primitive.Item
      className="relative cursor-pointer rounded-lg px-8 py-2 text-sm outline-none data-[highlighted]:bg-white/10 data-[state=checked]:font-semibold"
      {...props}
    >
      <Primitive.ItemText>{children}</Primitive.ItemText>
      <Primitive.ItemIndicator className="absolute left-2">
        <Check size={14} />
      </Primitive.ItemIndicator>
    </Primitive.Item>
  );
}
