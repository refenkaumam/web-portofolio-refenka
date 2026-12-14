import { useEffect, useState } from 'react'

export function useDevicePerformance() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = () => setReducedMotion(motion.matches)

    window.addEventListener('resize', onResize)
    motion.addEventListener('change', onMotion)
    return () => {
      window.removeEventListener('resize', onResize)
      motion.removeEventListener('change', onMotion)
    }
  }, [])

  return { isMobile, reducedMotion }
}
