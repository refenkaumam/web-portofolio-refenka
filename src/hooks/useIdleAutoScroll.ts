import { useEffect } from 'react'

type Phase = 'idle' | 'down' | 'bottom-wait' | 'returning' | 'top-wait'

const BOTTOM_EPSILON = 2

export function useIdleAutoScroll({
  idleMs = 60000,
  speedPxPerSec = 45,
  enabled = true,
}: { idleMs?: number; speedPxPerSec?: number; enabled?: boolean } = {}) {
  useEffect(() => {
    if (!enabled) return
    let phase: Phase = 'idle'
    let idleTimer: number | undefined
    let pauseTimer: number | undefined
    let raf = 0
    let last = 0

    const blocked = () =>
      document.hidden ||
      document.querySelector('[role="dialog"]') !== null ||
      getComputedStyle(document.body).overflow === 'hidden'

    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_EPSILON

    const stop = () => {
      phase = 'idle'
      cancelAnimationFrame(raf)
      raf = 0
      window.clearTimeout(pauseTimer)
    }

    const tick = (now: number) => {
      if (phase !== 'down') return
      // delta time keeps the speed identical on 60/120/144 Hz screens
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (atBottom()) {
        phase = 'bottom-wait'
        pauseTimer = window.setTimeout(() => {
          if (phase !== 'bottom-wait') return
          phase = 'returning'
          window.scrollTo({ top: 0, behavior: 'smooth' })
          pauseTimer = window.setTimeout(() => {
            if (phase !== 'returning') return
            if (blocked()) stop()
            else startDown()
          }, 2500)
        }, 2000)
        return
      }
      window.scrollBy(0, speedPxPerSec * dt)
      raf = requestAnimationFrame(tick)
    }

    const startDown = () => {
      phase = 'down'
      last = performance.now()
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }

    const arm = () => {
      window.clearTimeout(idleTimer)
      idleTimer = window.setTimeout(() => {
        if (blocked()) {
          arm()
          return
        }
        startDown()
      }, idleMs)
    }

    const onActivity = () => {
      stop()
      arm()
    }

    const onScroll = () => {
      // scroll events fired by the auto-scroll itself must not reset the idle timer
      if (phase === 'idle') arm()
    }

    const onVisibility = () => {
      stop()
      arm()
    }

    arm()
    const passive = { passive: true } as const
    window.addEventListener('mousemove', onActivity, passive)
    window.addEventListener('mousedown', onActivity, passive)
    window.addEventListener('wheel', onActivity, passive)
    window.addEventListener('touchstart', onActivity, passive)
    window.addEventListener('keydown', onActivity)
    window.addEventListener('scroll', onScroll, passive)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      window.clearTimeout(idleTimer)
      window.removeEventListener('mousemove', onActivity)
      window.removeEventListener('mousedown', onActivity)
      window.removeEventListener('wheel', onActivity)
      window.removeEventListener('touchstart', onActivity)
      window.removeEventListener('keydown', onActivity)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [enabled, idleMs, speedPxPerSec])
}
