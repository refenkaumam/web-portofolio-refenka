import { useReducedMotion } from 'framer-motion'
import { usePointerFine } from './usePointerFine'

// Windows battery saver can switch prefers-reduced-motion on; on a desktop
// (fine pointer) the portfolio stays animated, while touch devices keep
// honoring the OS preference and skip cursor-heavy effects.
export function useMotionPreference() {
  const fine = usePointerFine()
  const osReduced = useReducedMotion() ?? false
  return { fine, reduced: !fine && osReduced }
}
