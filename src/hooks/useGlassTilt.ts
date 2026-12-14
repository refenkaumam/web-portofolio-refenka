import { useRef, type PointerEvent } from 'react'

const MAX_TILT = 4.5 // degrees

// Writes CSS variables and a transform directly on the node, so the effect
// stays off React's render path and runs on the compositor.
export function useGlassTilt<T extends HTMLElement>(disabled = false) {
  const ref = useRef<T>(null)

  const onPointerMove = (event: PointerEvent<T>) => {
    const el = ref.current
    if (!el || disabled || event.pointerType !== 'mouse') return
    const rect = el.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    el.style.setProperty('--mouse-x', `${x}px`)
    el.style.setProperty('--mouse-y', `${y}px`)
    const rotateX = ((0.5 - y / rect.height) * MAX_TILT * 2).toFixed(2)
    const rotateY = ((x / rect.width - 0.5) * MAX_TILT * 2).toFixed(2)
    el.style.transform = `translateY(-2px) perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const onPointerLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
    el.style.removeProperty('--mouse-x')
    el.style.removeProperty('--mouse-y')
  }

  return { ref, onPointerMove, onPointerLeave }
}
