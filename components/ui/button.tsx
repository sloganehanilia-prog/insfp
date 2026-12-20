import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';
export function buttonClass(variant: 'primary' | 'outline' | 'plain' = 'outline') {
  return cn('inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed', `ui-${variant}`);
}
export function Button({className, variant = 'outline', type = 'button', ...props}: ComponentProps<'button'> & { variant?: 'primary' | 'outline' | 'plain' }) {
  return <button type={type} className={cn(buttonClass(variant), className)} {...props} />;
}
