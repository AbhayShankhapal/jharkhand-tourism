// filepath: d:\SIH\project\JHARKHAND-TOURISM\src\components\ui\carousel.jsx
// ...existing code...
'use client'

import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const CarouselContext = React.createContext(null)

function useCarousel() {
  const ctx = React.useContext(CarouselContext)
  if (!ctx) throw new Error('useCarousel must be used inside <Carousel />')
  return ctx
}

export function Carousel({
  orientation = 'horizontal',
  setApi,
  className,
  children,
  snap = true,
  gap = 16,
  ...props
}) {
  const viewportRef = React.useRef(null)
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(false)

  const updateState = React.useCallback(() => {
    const el = viewportRef.current
    if (!el) return
    if (orientation === 'horizontal') {
      setCanScrollPrev(el.scrollLeft > 5)
      setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 5)
    } else {
      setCanScrollPrev(el.scrollTop > 5)
      setCanScrollNext(el.scrollTop + el.clientHeight < el.scrollHeight - 5)
    }
  }, [orientation])

  const scrollByOne = React.useCallback(
    (dir = 1) => {
      const el = viewportRef.current
      if (!el) return
      const size = orientation === 'horizontal' ? el.clientWidth : el.clientHeight
      const offset = (size + gap) * dir
      if (orientation === 'horizontal') {
        el.scrollBy({ left: offset, behavior: 'smooth' })
      } else {
        el.scrollBy({ top: offset, behavior: 'smooth' })
      }
    },
    [orientation, gap],
  )

  const api = React.useMemo(
    () => ({
      scrollPrev: () => scrollByOne(-1),
      scrollNext: () => scrollByOne(1),
      ref: viewportRef,
    }),
    [scrollByOne],
  )

  React.useEffect(() => {
    if (typeof setApi === 'function') setApi(api)
  }, [api, setApi])

  React.useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    updateState()
    const onScroll = () => updateState()
    el.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateState)
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateState)
    }
  }, [updateState])

  const handleKey = React.useCallback(
    (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        scrollByOne(-1)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        scrollByOne(1)
      } else if (e.key === 'ArrowUp' && orientation === 'vertical') {
        e.preventDefault()
        scrollByOne(-1)
      } else if (e.key === 'ArrowDown' && orientation === 'vertical') {
        e.preventDefault()
        scrollByOne(1)
      }
    },
    [scrollByOne, orientation],
  )

  return (
    <CarouselContext.Provider
      value={{
        viewportRef,
        orientation,
        gap,
        canScrollPrev,
        canScrollNext,
        scrollPrev: api.scrollPrev,
        scrollNext: api.scrollNext,
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        onKeyDown={handleKey}
        className={cn('relative', className)}
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

export function CarouselViewport({ className, style, children, ...props }) {
  const { viewportRef, orientation, gap, scrollNext } = useCarousel()
  const base = orientation === 'horizontal'
    ? {
        display: 'flex',
        gap: gap,
        overflowX: 'auto',
        scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch',
      }
    : {
        display: 'block',
        gap: gap,
        overflowY: 'auto',
        scrollSnapType: 'y mandatory',
        WebkitOverflowScrolling: 'touch',
      }

  return (
    <div
      ref={viewportRef}
      data-slot="carousel-content"
      className={cn('no-scrollbar', className)}
      style={{ ...base, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}

export function CarouselSlide({ className, style, children, width = '100%', ...props }) {
  const { orientation, gap } = useCarousel()
  const slideStyle =
    orientation === 'horizontal'
      ? {
          flex: `0 0 ${width}`,
          scrollSnapAlign: 'start',
          paddingRight: gap,
        }
      : {
          scrollSnapAlign: 'start',
          marginBottom: gap,
        }

  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn(className)}
      style={{ ...slideStyle, ...style }}
      {...props}
    >
      {children}
    </div>
  )
}

export function CarouselPrevious({ className, variant = 'outline', size = 'icon', ...props }) {
  const { scrollPrev, canScrollPrev, orientation } = useCarousel()
  const posClass = orientation === 'horizontal'
    ? 'top-1/2 -left-12 -translate-y-1/2'
    : '-top-12 left-1/2 -translate-x-1/2 rotate-90'

  return (
    <Button
      data-slot="carousel-previous"
      variant={variant}
      size={size}
      className={cn('absolute size-8 rounded-full', posClass, className)}
      onClick={scrollPrev}
      disabled={!canScrollPrev}
      {...props}
    >
      <ArrowLeft />
      <span className="sr-only">Previous slide</span>
    </Button>
  )
}

export function CarouselNext({ className, variant = 'outline', size = 'icon', ...props }) {
  const { scrollNext, canScrollNext, orientation } = useCarousel()
  const posClass = orientation === 'horizontal'
    ? 'top-1/2 -right-12 -translate-y-1/2'
    : '-bottom-12 left-1/2 -translate-x-1/2 rotate-90'

  return (
    <Button
      data-slot="carousel-next"
      variant={variant}
      size={size}
      className={cn('absolute size-8 rounded-full', posClass, className)}
      onClick={scrollNext}
      disabled={!canScrollNext}
      {...props}
    >
      <ArrowRight />
      <span className="sr-only">Next slide</span>
    </Button>
  )
}
// ...existing code...