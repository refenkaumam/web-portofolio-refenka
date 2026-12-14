import type { ReactNode } from 'react'
import { MotionConfig, type Transition } from 'framer-motion'

export const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const DEFAULT_TRANSITION: Transition = { duration: 0.5, ease: EASE }

// "never" keeps animations running on desktop: Windows battery saver can turn
// prefers-reduced-motion on, which would otherwise freeze the whole portfolio.
// Touch devices still opt out through their own reduced-motion checks.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="never" transition={DEFAULT_TRANSITION}>
      {children}
    </MotionConfig>
  )
}
