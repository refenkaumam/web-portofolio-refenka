import { useEffect, useState, type MouseEvent, type PointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import { useMotionPreference } from '../../hooks/useMotionPreference'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import MagneticButton from '../motion/MagneticButton'
import { EASE } from '../motion/MotionProvider'
import { press } from '../motion/press'

const PILL_SPRING = { type: 'spring', stiffness: 380, damping: 32 } as const
const GLINT_WIDTH = 96

export default function Navbar() {
  const { profile, navLinks } = usePortfolio().data
  const { navigate, navigating, navKey } = useSectionNavigation()
  const { fine } = useMotionPreference()
  const [active, setActive] = useState('beranda')
  const [hovered, setHovered] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()
  const glint = useMotionValue(0)
  const glintSpring = useSpring(glint, { stiffness: 220, damping: 30 })

  useMotionValueEvent(scrollY, 'change', (latest) => setCompact(latest > 40))

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setMenuOpen(false)
    navigate(event.currentTarget.hash)
  }

  const onNavPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!fine) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - GLINT_WIDTH / 2
    glint.set(Math.max(0, Math.min(x, rect.width - GLINT_WIDTH)))
  }

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6">
      <motion.nav
        aria-label="Navigasi utama"
        onPointerMove={onNavPointerMove}
        animate={{ y: compact ? -4 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`glass-strong relative mx-auto flex items-center justify-between gap-2 rounded-full px-2.5 transition-[padding,max-width,box-shadow] duration-300 sm:px-3 ${
          compact
            ? 'max-w-4xl py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_20px_40px_rgba(0,0,0,0.85)]'
            : 'max-w-5xl py-2.5'
        }`}
      >
        {fine && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-0 h-px overflow-hidden rounded-full"
          >
            <motion.span
              style={{ x: glintSpring }}
              className="absolute inset-y-0 left-0 w-24 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.9),transparent_70%)]"
            />
          </span>
        )}

        <motion.a
          {...press}
          href="#beranda"
          onClick={go}
          className="flex min-h-11 items-center gap-2.5 rounded-full pl-2 pr-3"
          aria-label={`${profile.name} — kembali ke atas`}
        >
          <motion.span
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="grid size-8 place-items-center rounded-full bg-white font-mono text-[11px] font-semibold text-black"
          >
            {profile.initials}
          </motion.span>
          <span className="hidden text-sm font-bold tracking-tight sm:inline">
            {profile.shortName}
          </span>
        </motion.a>

        <ul className="hidden items-center gap-0.5 lg:flex" onMouseLeave={() => setHovered(null)}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <motion.a
                {...press}
                href={`#${link.id}`}
                onClick={go}
                onMouseEnter={() => setHovered(link.id)}
                aria-current={active === link.id ? 'true' : undefined}
                className={`relative flex min-h-11 items-center rounded-full px-3.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  active === link.id ? 'text-white' : 'text-muted hover:text-white'
                }`}
              >
                {hovered === link.id && (
                  <motion.span
                    layoutId="navbar-hover-pill"
                    aria-hidden="true"
                    transition={PILL_SPRING}
                    className="absolute inset-x-0 inset-y-1 rounded-full bg-white/[0.07]"
                  />
                )}
                {active === link.id && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    aria-hidden="true"
                    transition={PILL_SPRING}
                    className="absolute inset-x-0 inset-y-1 rounded-full border border-white/15 bg-white/[0.12]"
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  {active === link.id && (
                    <span className="size-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]" />
                  )}
                  {link.label}
                </span>
              </motion.a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <MagneticButton>
            <motion.a
              {...press}
              href={`mailto:${profile.email}`}
              className="group hidden min-h-11 items-center overflow-hidden rounded-full bg-white px-4 text-[13px] font-semibold text-black sm:inline-flex"
            >
              <span className="relative block overflow-hidden">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                  Hubungi Saya
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
                >
                  Hubungi Saya
                </span>
              </span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="ml-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </motion.a>
          </MagneticButton>
          <motion.button
            {...press}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
          >
            {menuOpen ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </motion.button>
        </div>

        <motion.span
          aria-hidden="true"
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-8 bottom-0 h-px origin-left bg-white/50"
        />

        <AnimatePresence>
          {navigating && (
            <motion.span
              key={navKey}
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 1 }}
              animate={{ scaleX: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                scaleX: { duration: 1.1, ease: EASE },
                opacity: { duration: 0.3, ease: 'linear' },
              }}
              className="absolute inset-x-5 bottom-0 h-px origin-left bg-white shadow-[0_0_10px_rgba(255,255,255,0.7)]"
            />
          )}
        </AnimatePresence>
      </motion.nav>

      <div
        id="mobile-menu"
        className={`glass-strong mx-auto mt-2 max-w-5xl origin-top overflow-hidden rounded-3xl p-2 transition-all duration-300 ease-out lg:hidden ${
          menuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <ul className="grid gap-0.5">
          {navLinks.map((link) => (
            <li key={link.id}>
              <motion.a
                {...press}
                href={`#${link.id}`}
                onClick={go}
                aria-current={active === link.id ? 'true' : undefined}
                className={`flex min-h-11 items-center rounded-2xl px-4 text-sm font-medium transition-colors ${
                  active === link.id ? 'bg-white/10 text-white' : 'text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </motion.a>
            </li>
          ))}
          <li className="mt-1 px-1 pb-1">
            <motion.a
              {...press}
              href={`mailto:${profile.email}`}
              className="flex min-h-11 items-center justify-center rounded-2xl bg-white text-sm font-semibold text-black"
            >
              Hubungi Saya
            </motion.a>
          </li>
        </ul>
      </div>
    </header>
  )
}
