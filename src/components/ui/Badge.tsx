import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  children?: React.ReactNode;
  variant?: 'default' | 'secondary' | 'outline' | 'expert' | 'advanced' | 'intermediate';
  key?: React.Key;
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div data-variant={variant}
      className={cn(
        'md-chip inline-flex items-center px-2.5 py-1 text-xs font-semibold',
        className
      )}
      {...props}
    />
  );
}
