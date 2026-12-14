import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { useReducedMotion } from 'framer-motion'
import { useLenis } from './useLenis'

type SectionNavigation = {
  navigating: boolean
  navKey: number
  navigate: (hash: string) => void
}

const SectionNavigationContext = createContext<SectionNavigation>({
  navigating: false,
  navKey: 0,
  navigate: () => {},
})

export function useSectionNavigation() {
  return useContext(SectionNavigationContext)
}

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export function SectionNavigationProvider({ children }: { children: ReactNode }) {
  const lenisRef = useLenis()
  const reduced = useReducedMotion()
  const [nav, setNav] = useState({ navigating: false, navKey: 0 })
  const tokenRef = useRef(0)
  const landingRef = useRef<Animation | null>(null)

  const focusTarget = useCallback(
    (target: HTMLElement, hash: string) => {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
      history.replaceState(null, '', hash)
      if (reduced) return
      landingRef.current?.cancel()
      landingRef.current = target.animate(
        [{ opacity: 0.6 }, { opacity: 1 }],
        { duration: 400, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
      )
    },
    [reduced],
  )

  const navigate = useCallback(
    (hash: string) => {
      const target = document.querySelector<HTMLElement>(hash)
      if (!target) return
      const header = document.querySelector('header')
      const offset = -((header?.getBoundingClientRect().height ?? 64) + 24)
      const lenis = lenisRef.current
      const token = ++tokenRef.current

      if (reduced || !lenis) {
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset })
        setNav((state) => ({ ...state, navigating: false }))
        focusTarget(target, hash)
        return
      }

      setNav((state) => ({ navigating: true, navKey: state.navKey + 1 }))
      lenis.scrollTo(target, {
        offset,
        duration: 1.1,
        easing: easeOutExpo,
        onComplete: () => {
          if (token !== tokenRef.current) return
          setNav((state) => ({ ...state, navigating: false }))
          focusTarget(target, hash)
        },
      })
    },
    [focusTarget, lenisRef, reduced],
  )

  // A wheel or touch gesture means the user took over; drop the line.
  useEffect(() => {
    if (!nav.navigating) return
    const cancel = () => {
      tokenRef.current += 1
      setNav((state) => ({ ...state, navigating: false }))
    }
    window.addEventListener('wheel', cancel, { passive: true, once: true })
    window.addEventListener('touchstart', cancel, { passive: true, once: true })
    return () => {
      window.removeEventListener('wheel', cancel)
      window.removeEventListener('touchstart', cancel)
    }
  }, [nav.navigating])

  return (
    <SectionNavigationContext.Provider value={{ ...nav, navigate }}>
      {children}
    </SectionNavigationContext.Provider>
  )
}
