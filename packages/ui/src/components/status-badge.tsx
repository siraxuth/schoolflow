import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '../lib/utils'

const statusBadgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium',
  {
    variants: {
      variant: {
        active: 'bg-success/10 text-success',
        idle: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
        warning: 'bg-amber/10 text-amber-600',
        danger: 'bg-danger/10 text-danger',
        offline: 'bg-slate-200 text-slate-500',
        info: 'bg-primary/10 text-primary',
      },
    },
    defaultVariants: {
      variant: 'idle',
    },
  },
)

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {
  dot?: boolean
  label: string
}

export function StatusBadge({ className, variant, dot = true, label, ...props }: StatusBadgeProps) {
  return (
    <span className={cn(statusBadgeVariants({ variant, className }))} {...props}>
      {dot && (
        <span
          className={cn('h-1.5 w-1.5 rounded-full', {
            'bg-success': variant === 'active',
            'bg-slate-400': variant === 'idle',
            'bg-amber-500': variant === 'warning',
            'bg-danger': variant === 'danger',
            'bg-slate-400': variant === 'offline',
            'bg-primary': variant === 'info',
          })}
        />
      )}
      {label}
    </span>
  )
}
