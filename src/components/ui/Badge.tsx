import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline' | 'expert' | 'advanced' | 'intermediate';
  key?: React.Key;
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: 'border-transparent bg-zinc-900 text-zinc-50 hover:bg-zinc-900/80 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/80',
    secondary: 'border-transparent bg-purple-500/10 text-purple-700 dark:text-purple-400',
    outline: 'text-zinc-950 dark:text-zinc-50 border-zinc-200 dark:border-zinc-800',
    expert: 'border-transparent bg-indigo-500/10 text-indigo-700 dark:text-indigo-400',
    advanced: 'border-transparent bg-purple-500/10 text-purple-700 dark:text-purple-400',
    intermediate: 'border-transparent bg-blue-500/10 text-blue-700 dark:text-blue-400',
  };

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
