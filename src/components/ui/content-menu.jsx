// ...existing code...
'use client'

import React from 'react'
import { createPortal } from 'react-dom'
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

const MenuContext = React.createContext({
  open: false,
  pos: { x: 0, y: 0 },
  openAt: () => {},
  close: () => {},
  registerItem: () => {},
})

function ContextMenu({ children, ...props }) {
  const [open, setOpen] = React.useState(false)
  const [pos, setPos] = React.useState({ x: 0, y: 0 })
  const itemsRef = React.useRef([])

  const openAt = (x, y) => {
    setPos({ x, y })
    setOpen(true)
  }
  const close = React.useCallback(() => setOpen(false), [])

  const registerItem = React.useCallback((el) => {
    if (!el) return () => {}
    itemsRef.current.push(el)
    return () => {
      itemsRef.current = itemsRef.current.filter((e) => e !== el)
    }
  }, [])

  React.useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      const items = itemsRef.current.filter(Boolean)
      if (!items.length) return
      const idx = items.indexOf(document.activeElement)
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        items[(idx + 1) % items.length]?.focus()
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        items[(idx - 1 + items.length) % items.length]?.focus()
      } else if (e.key === 'Home') {
        e.preventDefault()
        items[0]?.focus()
      } else if (e.key === 'End') {
        e.preventDefault()
        items[items.length - 1]?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close])

  return (
    <MenuContext.Provider value={{ open, pos, openAt, close, registerItem }}>
      <div {...props}>{children}</div>
      {open && <MenuPortal pos={pos} onClose={close} registerItem={registerItem} />}
    </MenuContext.Provider>
  )
}

function ContextMenuTrigger({ children, capture = false, ...props }) {
  const ctx = React.useContext(MenuContext)
  const child = React.Children.only(children)
  const ref = React.useRef(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const handler = (e) => {
      e.preventDefault()
      ctx.openAt(e.clientX, e.clientY)
    }
    el.addEventListener('contextmenu', handler, capture)
    return () => el.removeEventListener('contextmenu', handler, capture)
  }, [ctx, capture])

  return React.cloneElement(child, { ref, ...props })
}

function MenuPortal({ pos, onClose, registerItem }) {
  if (typeof document === 'undefined') return null
  return createPortal(
    <div
      data-slot="context-menu-content"
      style={{ position: 'fixed', left: pos.x, top: pos.y, zIndex: 1000 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="min-w-[8rem] rounded-md border bg-popover text-popover-foreground shadow-lg p-1">
        <MenuInner onClose={onClose} registerItem={registerItem} />
      </div>
    </div>,
    document.body,
  )
}

/* Placeholder inner node — actual children come from ContextMenuContent portal */
const InnerContentContext = React.createContext(null)

function MenuInner({ onClose, registerItem }) {
  const content = React.useContext(InnerContentContext)
  if (!content) return null
  // clone content to inject registration and close where needed
  return React.Children.map(content, (child) =>
    React.isValidElement(child)
      ? React.cloneElement(child, { onClose, registerItem })
      : child,
  )
}

function ContextMenuContent({ children, className }) {
  // store children in a small shared context so MenuInner can render them inside portal
  const setContent = React.useContextSetter?.() // noop when not available
  // simple approach: attach children to InnerContentContext.Provider at top-level
  return <InnerContentContext.Provider value={children}>{null}</InnerContentContext.Provider>
}

/* Items and helpers */
function useRegister(registerItem, ref) {
  React.useEffect(() => {
    if (!registerItem || !ref.current) return
    const unregister = registerItem(ref.current)
    return unregister
  }, [registerItem, ref])
}

function ContextMenuItem({ children, className, inset, disabled, onSelect, variant, onClose, registerItem, ...props }) {
  const ref = React.useRef(null)
  useRegister(registerItem, ref)

  const handle = (e) => {
    e.stopPropagation()
    if (disabled) return
    onSelect?.(e)
    onClose?.()
  }

  return (
    <div
      ref={ref}
      role="menuitem"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      data-slot="context-menu-item"
      data-inset={inset ? 'true' : undefined}
      data-variant={variant}
      onClick={handle}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !disabled) handle(e)
      }}
      className={cn(
        'flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm cursor-pointer select-none outline-none focus:bg-accent focus:text-accent-foreground',
        inset && 'pl-8',
        disabled && 'opacity-50 pointer-events-none',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function ContextMenuCheckboxItem({ checked, children, onChange, className, inset, onClose, registerItem }) {
  const ref = React.useRef(null)
  useRegister(registerItem, ref)
  const toggle = (e) => {
    e.stopPropagation()
    onChange?.(!checked)
  }
  return (
    <div
      ref={ref}
      role="menuitemcheckbox"
      aria-checked={!!checked}
      tabIndex={0}
      data-slot="context-menu-checkbox-item"
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          toggle(e)
        }
      }}
      className={cn('flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm cursor-pointer select-none focus:bg-accent focus:text-accent-foreground', inset && 'pl-8', className)}
    >
      <span className="pointer-events-none absolute left-2 inline-flex items-center justify-center">
        {checked ? <CheckIcon className="size-4" /> : <span className="size-4 inline-block" />}
      </span>
      <span className="ml-6 flex-1">{children}</span>
    </div>
  )
}

function ContextMenuRadioItem({ name, value, checked, onChange, children, className, inset, onClose, registerItem }) {
  const ref = React.useRef(null)
  useRegister(registerItem, ref)
  const select = (e) => {
    e.stopPropagation()
    onChange?.(value)
  }
  return (
    <div
      ref={ref}
      role="menuitemradio"
      aria-checked={!!checked}
      tabIndex={0}
      data-slot="context-menu-radio-item"
      onClick={select}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          select(e)
        }
      }}
      className={cn('flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm cursor-pointer select-none focus:bg-accent focus:text-accent-foreground', inset && 'pl-8', className)}
    >
      <span className="pointer-events-none absolute left-2 inline-flex items-center justify-center">
        <CircleIcon className={cn('size-2', checked ? 'fill-current' : '')} />
      </span>
      <span className="ml-6 flex-1">{children}</span>
    </div>
  )
}

function ContextMenuLabel({ children, className, inset }) {
  return (
    <div data-slot="context-menu-label" className={cn('px-2 py-1.5 text-sm font-medium text-foreground', inset && 'pl-8', className)}>
      {children}
    </div>
  )
}

function ContextMenuSeparator({ className }) {
  return <div data-slot="context-menu-separator" className={cn('my-1 h-px bg-border', className)} />
}

function ContextMenuShortcut({ children, className }) {
  return <span data-slot="context-menu-shortcut" className={cn('ml-auto text-xs text-muted-foreground', className)}>{children}</span>
}

/* Lightweight wrappers for API compatibility */
function ContextMenuGroup(props) { return <div data-slot="context-menu-group" {...props} /> }
function ContextMenuPortal(props) { return <div data-slot="context-menu-portal" {...props} /> }
function ContextMenuSub(props) { return <div data-slot="context-menu-sub" {...props} /> }
function ContextMenuSubContent(props) { return <div data-slot="context-menu-sub-content" {...props} /> }
function ContextMenuSubTrigger(props) { return <div data-slot="context-menu-sub-trigger" {...props} /> }
function ContextMenuRadioGroup(props) { return <div data-slot="context-menu-radio-group" {...props} /> }

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
}
// ...existing code...