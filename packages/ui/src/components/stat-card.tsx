import * as React from 'react'

import { cn } from '../lib/utils'
import { Card, CardContent } from './card'

interface StatCardProps {
  title: string
  value: string | number
  description?: string
  icon?: React.ReactNode
  trend?: {
    value: number
    label: string
    direction: 'up' | 'down' | 'neutral'
  }
  className?: string
}

export function StatCard({ title, value, description, icon, trend, className }: StatCardProps) {
  return (
    <Card className={cn('', className)}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
            <p className="font-display text-2xl font-bold text-slate-900 dark:text-slate-100">
              {value}
            </p>
            {description && (
              <p className="text-xs text-slate-400 dark:text-slate-500">{description}</p>
            )}
          </div>
          {icon && (
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
              {icon}
            </div>
          )}
        </div>
        {trend && (
          <div className="mt-4 flex items-center gap-1">
            <span
              className={cn('text-xs font-medium', {
                'text-success': trend.direction === 'up',
                'text-danger': trend.direction === 'down',
                'text-slate-500': trend.direction === 'neutral',
              })}
            >
              {trend.direction === 'up' ? '+' : trend.direction === 'down' ? '-' : ''}
              {trend.value}%
            </span>
            <span className="text-xs text-slate-400">{trend.label}</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
