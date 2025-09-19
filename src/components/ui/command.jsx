// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\components\ui\command.jsx
// ...existing code...
'use client'

import React from 'react'
import { SearchIcon } from 'lucide-react'

import { cn } from '@/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

/*
  Lightweight, project-local command palette components.
  Purpose: provide a small, unopinionated set of primitives to build
  a command/search UI without depending on external libraries.
*/

/* Top-level container */
function Command({ className, children, ...props }) {
  return (
    <div
      data-slot="command"
      role="application"
      className={cn('flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground', className)}
      {...props}
    >
      {children}
    </div>
  )
}

/* Dialog wrapper for the command palette */
function CommandDialog({
  title = 'Command',
  description,
  children,
  className,
  showCloseButton = true,
  ...props
}) {
  return (
    <Dialog {...props}>
      <DialogHeader className="sr-only">
        <DialogTitle>{title}</DialogTitle>
        {description ? <DialogDescription>{description}</DialogDescription> : null}
      </DialogHeader>

      <DialogContent className={cn('max-w-xl p-0', className)} showCloseButton={showCloseButton}>
        <Command>{children}</Command>
      </DialogContent>
    </Dialog>
  )
}

/* Input row with icon */
function CommandInput({ className, value, onChange, placeholder = 'Search...', ...props }) {
  return (
    <div data-slot="command-input-wrapper" className={cn('flex items-center gap-2 border-b px-3 py-2', className)}>
      <SearchIcon className="size-4 opacity-50" />
      <input
        data-slot="command-input"
        className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={placeholder}
        {...props}
      />
    </div>
  )
}

/* Scrollable results list */
function CommandList({ className, children, ...props }) {
  return (
    <div data-slot="command-list" role="listbox" className={cn('max-h-72 overflow-y-auto py-1', className)} {...props}>
      {children}
    </div>
  )
}

/* Shown when there are no results */
function CommandEmpty(props) {
  return (
    <div data-slot="command-empty" className="py-6 text-center text-sm text-muted-foreground" {...props} />
  )
}

/* Grouping of related commands */
function CommandGroup({ heading, className, children, ...props }) {
  return (
    <section data-slot="command-group" className={cn('px-2 py-1.5', className)} {...props}>
      {heading && <div className="mb-1 text-xs font-medium text-muted-foreground">{heading}</div>}
      <div className="flex flex-col gap-0">{children}</div>
    </section>
  )
}

/* Horizontal separator */
function CommandSeparator({ className, ...props }) {
  return <div data-slot="command-separator" className={cn('my-2 h-px bg-border', className)} {...props} />
}

/* Individual item - supports keyboard activation and optional shortcut */
function CommandItem({
  value,
  children,
  onSelect,
  shortcut,
  disabled = false,
  className,
  ...props
}) {
  const handleClick = () => {
    if (disabled) return
    onSelect?.(value)
  }

  const handleKey = (e) => {
    if (disabled) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect?.(value)
    }
  }

  return (
    <div
      role="option"
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      data-slot="command-item"
      onClick={handleClick}
      onKeyDown={handleKey}
      className={cn(
        'flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-2 text-sm hover:bg-accent hover:text-accent-foreground',
        disabled && 'opacity-50 pointer-events-none',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2">{children}</div>
      {shortcut && <span className="text-xs text-muted-foreground">{shortcut}</span>}
    </div>
  )
}

/* Small helper to render keyboard hint */
function CommandShortcut({ className, children, ...props }) {
  return (
    <span data-slot="command-shortcut" className={cn('ml-auto text-xs tracking-widest text-muted-foreground', className)} {...props}>
      {children}
    </span>
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
// ...existing code...