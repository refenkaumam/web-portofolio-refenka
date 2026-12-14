import type { MotionProps } from 'framer-motion'

export const press: Pick<MotionProps, 'whileHover' | 'whileTap' | 'transition'> = {
  whileHover: { y: -1 },
  whileTap: { scale: 0.97 },
  transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
}
