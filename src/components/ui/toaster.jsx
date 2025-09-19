// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\components\ui\toaster.jsx
// ...existing code...
'use client'

import React from 'react'
import { useToast } from '@/hooks/use-toast'

export function Toaster() {
  const { toasts = [], dismiss = () => {} } = useToast()

  return (
    <div
      data-slot="toaster"
      aria-live="polite"
      className="fixed right-4 bottom-4 z-50 flex flex-col-reverse gap-3 items-end"
    >
      {toasts.map(({ id, title, description, action, open = true }) => (
        <div
          key={id}
          role="status"
          aria-hidden={!open}
          className={[
            'w-80 max-w-full rounded-lg border bg-card/95 p-3 shadow-lg backdrop-blur-sm transition-transform duration-200',
            open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none',
          ].join(' ')}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              {title && <div className="font-medium text-sm text-foreground truncate">{title}</div>}
              {description && <div className="text-muted-foreground mt-1 text-xs line-clamp-3">{description}</div>}
            </div>

            <div className="flex items-center gap-2">
              {action && <div className="flex-shrink-0">{action}</div>}
              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => dismiss(id)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
// ...existing code...