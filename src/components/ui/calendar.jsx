// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\components\ui\calendar.jsx
// ...existing code...
'use client'

import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker } from 'react-day-picker'

import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

export function Calendar({ className, classNames = {}, showOutsideDays = true, ...props }) {
  return (
    <div className={cn('calendar-wrap rounded-lg p-3 bg-card', className)}>
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn('daypicker-root', className)}
        classNames={{
          root: 'dp-root',
          months: 'dp-months flex flex-col sm:flex-row gap-4',
          month: 'dp-month p-2',
          caption: 'dp-caption flex items-center justify-between pb-2',
          caption_label: 'dp-caption-label text-sm font-medium',
          nav: 'dp-nav flex items-center gap-2',
          nav_button: cn(buttonVariants({ variant: 'outline' }), 'dp-nav-button h-8 w-8 p-0 flex items-center justify-center'),
          nav_button_previous: 'dp-nav-prev',
          nav_button_next: 'dp-nav-next',
          table: 'dp-table w-full border-collapse',
          head_row: 'dp-head-row flex',
          head_cell: 'dp-head-cell text-xs text-muted-foreground w-9 text-center',
          row: 'dp-row flex w-full mt-2',
          cell: 'dp-cell h-9 w-9 flex items-center justify-center relative',
          day: cn(buttonVariants({ variant: 'ghost' }), 'dp-day h-9 w-9 p-0'),
          day_selected: 'dp-day-selected bg-primary text-primary-foreground',
          day_today: 'dp-day-today ring-1 ring-accent',
          day_outside: 'dp-day-outside opacity-40',
          day_disabled: 'dp-day-disabled opacity-30',
          ...classNames,
        }}
        components={{
          IconLeft: (p) => <ChevronLeft className="h-4 w-4" {...p} />,
          IconRight: (p) => <ChevronRight className="h-4 w-4" {...p} />,
        }}
        {...props}
      />
    </div>
  )
}
// ...existing code...  