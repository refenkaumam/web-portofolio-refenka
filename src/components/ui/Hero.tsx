import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion'
import { ArrowDown, Download, MapPin } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import AmbientArtifact from '../canvas/AmbientArtifact'
import BlurText from '../motion/BlurText'
import MagneticButton from '../motion/MagneticButton'
import { press } from '../motion/press'

export default function Hero() {
  const { profile } = usePortfolio().data
  const FACTS = [
    { label: 'Fokus', value: profile.focus },
    { label: 'Basis', value: profile.university },
    { label: 'Status', value: profile.availability, live: true },
  ]
  const reduced = useReducedMotion()
  const { navigate } = useSectionNavigation()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 72])
  const titleOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2])
  const factsY = useTransform(scrollYProgress, [0, 1], [0, 36])

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.08 } },
  }
  const item: Variants = {
    hidden: { opacity: 0, y: reduced ? 0 : 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  }

  return (
    <section
      ref={heroRef}
      id="beranda"
      className="relative flex min-h-[100svh] items-center px-4 pb-16 pt-28 sm:px-6 sm:pt-32"
    >
      <AmbientArtifact
        scrollProgress={scrollYProgress}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-5xl"
      >
        <motion.p
          variants={item}
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted"
        >
          <span className="h-px w-8 bg-white/40" aria-hidden="true" />
          Portofolio · 2026
        </motion.p>

        <motion.div style={{ y: titleY, opacity: titleOpacity }}>
          <BlurText
            as="h1"
            text={profile.name}
            effect="drift"
            animateBy="words"
            direction="top"
            trigger="load"
            startDelay={350}
            delay={120}
            stepDuration={0.55}
            blur={10}
            distance={42}
            focusOnHover
            className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[72px]"
          />

          <motion.p
            variants={item}
            className="mt-7 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
          >
            {profile.role}
            <span aria-hidden="true">—</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} aria-hidden="true" /> Malang, Indonesia
            </span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-muted"
          >
            {profile.heroBio}
          </motion.p>
        </motion.div>

        <motion.div variants={item} className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <MagneticButton className="w-full sm:w-auto">
            <motion.a
              {...press}
              href="#project"
              onClick={(event) => {
                event.preventDefault()
                navigate('#project')
              }}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-black sm:w-auto"
            >
              Lihat Project
              <ArrowDown size={16} aria-hidden="true" />
            </motion.a>
          </MagneticButton>
          <MagneticButton className="w-full sm:w-auto">
            <motion.a
              {...press}
              href={profile.cv}
              download
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 text-sm font-semibold text-white backdrop-blur-xl transition-colors hover:bg-white/[0.08] sm:w-auto"
            >
              Unduh CV
              <Download size={16} aria-hidden="true" />
            </motion.a>
          </MagneticButton>
        </motion.div>

        <motion.dl
          variants={item}
          style={{ y: factsY }}
          className="mt-16 grid overflow-hidden rounded-2xl border border-white/[0.1] bg-white/[0.03] backdrop-blur-xl sm:grid-cols-3"
        >
          {FACTS.map((fact, index) => (
            <div
              key={fact.label}
              className={`px-5 py-4 ${index > 0 ? 'border-t border-white/10 sm:border-l sm:border-t-0' : ''}`}
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">
                {fact.label}
              </dt>
              <dd className="mt-1.5 flex items-center gap-2 text-sm font-medium text-white">
                {fact.live && (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-white motion-safe:animate-pulse"
                  />
                )}
                {fact.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
