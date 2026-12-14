import { useState } from 'react'
import { motion } from 'framer-motion'
import { useMotionPreference } from '../../hooks/useMotionPreference'
import { EASE } from './MotionProvider'

export default function PageTransition() {
  const { reduced } = useMotionPreference()
  const [done, setDone] = useState(false)

  if (reduced || done) return null

  return (
    <motion.div
      aria-hidden="true"
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.75, ease: EASE }}
      onAnimationComplete={() => setDone(true)}
      className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-[#050505]"
    >
      <span className="absolute inset-3 border border-white/[0.16]" />
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
        REFENKA UMAM — PORTFOLIO
      </span>
    </motion.div>
  )
}
