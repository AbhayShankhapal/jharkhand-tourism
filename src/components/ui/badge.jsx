// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\components\ui\badge.jsx
// ...existing code...
import React from 'react'
import { cn } from '@/lib/utils'

const badgeVariants = {
  default: 'border-transparent bg-indigo-600 text-white hover:bg-indigo-500',
  secondary: 'border-transparent bg-slate-100 text-slate-900 hover:bg-slate-200',
  destructive: 'border-transparent bg-rose-50 text-rose-700 hover:bg-rose-100',
  outline: 'bg-transparent border-gray-200 text-foreground',
}

function getBadgeClasses(variant = 'default') {
  const base =
    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  return `${base} ${badgeVariants[variant] ?? badgeVariants.default}`
}

function Badge({ className = '', variant = 'default', children, ...props }) {
  return (
    <div
      role="status"
      className={cn(getBadgeClasses(variant), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export { Badge, badgeVariants }
// ...existing code...