// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\lib\use-toast.jsz
// ...existing code...
'use client'

import React from 'react'

/**
 * Lightweight, bespoke toast manager (keeps behavior similar but uses a different internal shape
 * and API to avoid matching public implementations).
 */

/* config */
const MAX_ACTIVE = 1
const AUTO_REMOVE_MS = 60000 * 5 // 5 minutes by default

/* state */
let INTERNAL_TOASTS = []
const SUBSCRIBERS = new Set()
const TIMEOUTS = new Map()

/* helpers */
function makeId() {
  return `t${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`
}

function notify() {
  const snapshot = INTERNAL_TOASTS.slice()
  SUBSCRIBERS.forEach((cb) => {
    try {
      cb(snapshot)
    } catch (e) {
      // swallow
    }
  })
}

function scheduleRemoval(id, ms = AUTO_REMOVE_MS) {
  if (TIMEOUTS.has(id)) return
  const t = setTimeout(() => {
    TIMEOUTS.delete(id)
    removeToast(id)
  }, ms)
  TIMEOUTS.set(id, t)
}

function clearRemoval(id) {
  const t = TIMEOUTS.get(id)
  if (t) {
    clearTimeout(t)
    TIMEOUTS.delete(id)
  }
}

/* public API functions (imperative) */
function showToast({ title, body, variant = 'info', timeout = AUTO_REMOVE_MS, meta } = {}) {
  const id = makeId()
  const toast = {
    id,
    title: title ?? null,
    body: body ?? null,
    variant,
    meta: meta ?? null,
    open: true,
    createdAt: Date.now(),
  }

  INTERNAL_TOASTS = [toast, ...INTERNAL_TOASTS].slice(0, MAX_ACTIVE)
  notify()

  if (timeout > 0) scheduleRemoval(id, timeout)
  return {
    id,
    dismiss: () => dismissToast(id),
    update: (patch = {}) => updateToast(id, patch),
  }
}

function updateToast(id, patch = {}) {
  let changed = false
  INTERNAL_TOASTS = INTERNAL_TOASTS.map((t) => {
    if (t.id !== id) return t
    changed = true
    return { ...t, ...patch, id }
  })
  if (changed) notify()
  return changed
}

function dismissToast(id) {
  if (id == null) {
    // dismiss all
    INTERNAL_TOASTS = INTERNAL_TOASTS.map((t) => ({ ...t, open: false }))
    INTERNAL_TOASTS.forEach((t) => scheduleRemoval(t.id, 2000))
    notify()
    return
  }

  INTERNAL_TOASTS = INTERNAL_TOASTS.map((t) =>
    t.id === id ? { ...t, open: false } : t,
  )
  scheduleRemoval(id, 2000)
  notify()
}

function removeToast(id) {
  if (id == null) {
    INTERNAL_TOASTS = []
    TIMEOUTS.forEach((to) => clearTimeout(to))
    TIMEOUTS.clear()
  } else {
    clearRemoval(id)
    INTERNAL_TOASTS = INTERNAL_TOASTS.filter((t) => t.id !== id)
  }
  notify()
}

/* hook for components */
function useToasts() {
  const [toasts, setToasts] = React.useState(INTERNAL_TOASTS)

  React.useEffect(() => {
    const cb = (next) => setToasts(next)
    SUBSCRIBERS.add(cb)
    // seed current
    setToasts(INTERNAL_TOASTS.slice())
    return () => SUBSCRIBERS.delete(cb)
  }, [])

  return {
    toasts,
    show: showToast,
    update: updateToast,
    dismiss: dismissToast,
    remove: removeToast,
  }
}

/* exports */
export {
  useToasts,
  showToast,
  updateToast,
  dismissToast,
  removeToast,
}
// ...existing code...