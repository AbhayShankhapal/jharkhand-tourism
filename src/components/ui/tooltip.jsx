// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\components\ui\tooltip.jsx
// ...existing code...
'use client'

import React from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/lib/utils'

/*
  Lightweight, project-specific tooltip (no external primitives).
  Exports:
    - TooltipProvider: optional global config (delayDuration)
    - Tooltip: convenience wrapper around provider
    - TooltipTrigger: wraps a single child and controls show/hide
    - TooltipContent: portal'ed content positioned next to trigger
*/

const TooltipContext = React.createContext({
  delayDuration: 0,
  registerTrigger: () => {},
  unregisterTrigger: () => {},
})

function TooltipProvider({ delayDuration = 0, children, ...props }) {
  const triggerRef = React.useRef(null)

  const registerTrigger = (el) => {
    triggerRef.current = el
  }
  const unregisterTrigger = () => {
    triggerRef.current = null
  }

  const value = React.useMemo(
    () => ({ delayDuration, triggerRef, registerTrigger, unregisterTrigger }),
    [delayDuration],
  )

  return (
    <TooltipContext.Provider value={value} {...props}>
      {children}
    </TooltipContext.Provider>
  )
}

function Tooltip({ delayDuration = 0, children, ...props }) {
  return (
    <TooltipProvider delayDuration={delayDuration} {...props}>
      {children}
    </TooltipProvider>
  )
}

function TooltipTrigger({ children, asChild = false, ...rest }) {
  const ctx = React.useContext(TooltipContext)
  const elRef = React.useRef(null)
  const hideTimer = React.useRef(null)
  const showTimer = React.useRef(null)

  React.useEffect(() => {
    if (ctx?.registerTrigger) ctx.registerTrigger(elRef)
    return () => {
      if (ctx?.unregisterTrigger) ctx.unregisterTrigger()
      clearTimeout(showTimer.current)
      clearTimeout(hideTimer.current)
    }
  }, [ctx])

  const show = () => {
    clearTimeout(hideTimer.current)
    showTimer.current = setTimeout(() => {
      if (elRef.current) elRef.current.setAttribute('data-tooltip-open', 'true')
    }, ctx?.delayDuration ?? 0)
  }

  const hide = () => {
    clearTimeout(showTimer.current)
    hideTimer.current = setTimeout(() => {
      if (elRef.current) elRef.current.setAttribute('data-tooltip-open', 'false')
    }, 50)
  }

  const child = React.Children.only(children)
  const propsToMerge = {
    ref: elRef,
    onMouseEnter: (e) => {
      child.props.onMouseEnter?.(e)
      show()
    },
    onMouseLeave: (e) => {
      child.props.onMouseLeave?.(e)
      hide()
    },
    onFocus: (e) => {
      child.props.onFocus?.(e)
      show()
    },
    onBlur: (e) => {
      child.props.onBlur?.(e)
      hide()
    },
    'data-slot': 'tooltip-trigger',
    'data-tooltip-open': 'false',
    ...rest,
  }

  return asChild ? React.cloneElement(child, propsToMerge) : <button type="button" {...propsToMerge}>{child}</button>
}

function TooltipContent({
  className,
  side = 'top',
  sideOffset = 8,
  children,
  arrow = true,
  ...props
}) {
  const ctx = React.useContext(TooltipContext)
  const el = React.useRef(null)
  const [style, setStyle] = React.useState({ left: 0, top: 0, opacity: 0, transform: '' })

  React.useEffect(() => {
    const triggerEl = ctx?.triggerRef?.current?.current
    if (!triggerEl || typeof document === 'undefined') return

    const compute = () => {
      const rect = triggerEl.getBoundingClientRect()
      const tooltipEl = el.current
      if (!tooltipEl) return
      const tw = tooltipEl.offsetWidth
      const th = tooltipEl.offsetHeight
      const vw = window.innerWidth
      const vh = window.innerHeight

      let left = rect.left + rect.width / 2 - tw / 2
      let top = rect.top - th - sideOffset
      if (side === 'bottom') top = rect.bottom + sideOffset
      if (side === 'left') {
        left = rect.left - tw - sideOffset
        top = rect.top + rect.height / 2 - th / 2
      }
      if (side === 'right') {
        left = rect.right + sideOffset
        top = rect.top + rect.height / 2 - th / 2
      }

      left = Math.max(6, Math.min(left, vw - tw - 6))
      top = Math.max(6, Math.min(top, vh - th - 6))

      setStyle({ left, top, opacity: 1, transform: 'translateZ(0)' })
    }

    compute()
    const ro = new ResizeObserver(compute)
    window.addEventListener('resize', compute)
    window.addEventListener('scroll', compute, true)
    ro.observe(triggerEl)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', compute)
      window.removeEventListener('scroll', compute, true)
    }
  }, [ctx, side, sideOffset, children])

  // Track trigger open state
  React.useEffect(() => {
    const triggerEl = ctx?.triggerRef?.current?.current
    if (!triggerEl) return
    const obs = new MutationObserver(() => {
      const isOpen = triggerEl.getAttribute('data-tooltip-open') === 'true'
      setStyle((s) => ({ ...s, opacity: isOpen ? 1 : 0 }))
    })
    obs.observe(triggerEl, { attributes: true, attributeFilter: ['data-tooltip-open'] })
    return () => obs.disconnect()
  }, [ctx])

  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      ref={el}
      data-slot="tooltip-content"
      role="status"
      className={cn(
        'pointer-events-none z-50 w-fit rounded-md px-3 py-1.5 text-xs transition-opacity duration-150',
        'bg-primary text-primary-foreground',
        className,
      )}
      style={{
        position: 'fixed',
        left: style.left,
        top: style.top,
        opacity: style.opacity,
        transform: style.transform,
      }}
      {...props}
    >
      <div>{children}</div>
      {arrow && (
        <span
          data-slot="tooltip-arrow"
          style={{
            position: 'absolute',
            width: 8,
            height: 8,
            transform: 'rotate(45deg)',
            background: 'inherit',
            left: '50%',
            marginLeft: -4,
            bottom: side === 'top' ? -4 : undefined,
            top: side === 'bottom' ? -4 : undefined,
          }}
        />
      )}
    </div>,
    document.body,
  )
}

export { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent }
// ...existing code...