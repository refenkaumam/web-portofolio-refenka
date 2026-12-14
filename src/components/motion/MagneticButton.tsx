import { type PointerEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMotionPreference } from '../../hooks/useMotionPreference'

const MAX_PULL = 4 // px

export default function MagneticButton({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const { fine, reduced } = useMotionPreference()
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 22 })
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 22 })

  const onPointerMove = (event: PointerEvent<HTMLSpanElement>) => {
    if (reduced || !fine || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * MAX_PULL)
    y.set(((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * MAX_PULL)
  }

  const onPointerLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.span
      style={{ x, y }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={`inline-flex ${className}`}
    >
      {children}
    </motion.span>
  )
}
