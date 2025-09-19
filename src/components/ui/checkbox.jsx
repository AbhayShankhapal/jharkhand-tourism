// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\components\ui\checkbox.jsx
// ...existing code...
'use client'

import React from 'react'
import { Check } from 'lucide-react'

import { cn } from '@/lib/utils'

const Checkbox = React.forwardRef(function Checkbox(props, ref) {
  const { className = '', id, checked, defaultChecked, onChange, ...rest } = props

  const isControlled = checked !== undefined
  const [internalChecked, setInternalChecked] = React.useState(!!defaultChecked)
  const inputRef = React.useRef(null)

  React.useImperativeHandle(ref, () => inputRef.current, [])

  const handleChange = (e) => {
    if (!isControlled) setInternalChecked(e.target.checked)
    onChange?.(e)
  }

  const isChecked = isControlled ? checked : internalChecked

  return (
    <label
      htmlFor={id}
      data-slot="checkbox"
      className={cn('inline-flex items-center gap-2 cursor-pointer select-none', className)}
    >
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        checked={isChecked}
        defaultChecked={defaultChecked}
        onChange={handleChange}
        className="sr-only peer"
        aria-checked={isChecked}
        {...rest}
      />
      <span
        aria-hidden="true"
        className={cn(
          'inline-grid place-items-center w-4 h-4 rounded-sm border transition-colors',
          isChecked ? 'bg-blue-600 border-blue-600 text-white' : 'bg-transparent border-gray-300 text-transparent'
        )}
      >
        <Check className="w-3 h-3" />
      </span>
    </label>
  )
})

export { Checkbox }
// ...existing code...