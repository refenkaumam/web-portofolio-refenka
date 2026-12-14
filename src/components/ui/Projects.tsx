import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import type { Project } from '../../data/portfolio'
import { useLenis } from '../../hooks/useLenis'
import FadeInSection from '../motion/FadeInSection'
import { EASE } from '../motion/MotionProvider'
import { StaggerGroup, StaggerItem } from '../motion/Stagger'
import TiltGlassCard from '../motion/TiltGlassCard'
import { press } from '../motion/press'
import ProjectMockup from './ProjectMockup'
import SectionHeading from './SectionHeading'

const FILTERS = ['Semua', 'Web', 'Mobile & AI'] as const
type Filter = (typeof FILTERS)[number]

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project
  onOpen: (event: MouseEvent<HTMLButtonElement>) => void
}) {
  return (
    <TiltGlassCard
      as="button"
      type="button"
      onClick={onOpen}
      className="glass flex h-full w-full flex-col text-left transition-[background-color,border-color] duration-300 hover:border-white/35 hover:bg-white/[0.07]"
    >
      <ProjectMockup project={project} />
      <div className="relative p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            {project.category}
            {project.featured && (
              <span className="rounded-full border border-white/20 px-2 py-0.5 text-[9px] text-white">
                Featured
              </span>
            )}
          </span>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
        <h3 className="mt-2 font-display text-lg font-bold">{project.title}</h3>
        <p className="mt-1 text-[13px] leading-relaxed text-muted">{project.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </TiltGlassCard>
  )
}

export default function Projects() {
  const { projects } = usePortfolio().data
  const [filter, setFilter] = useState<Filter>('Semua')
  const [selected, setSelected] = useState<Project | null>(null)
  const [origin, setOrigin] = useState('50% 50%')
  const originRef = useRef<HTMLButtonElement | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lenisRef = useLenis()
  const visible = filter === 'Semua' ? projects : projects.filter((p) => p.category === filter)

  const close = () => setSelected(null)

  const open = (project: Project, event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setOrigin(
      `${((rect.left + rect.width / 2) / window.innerWidth) * 100}% ${
        ((rect.top + rect.height / 2) / window.innerHeight) * 100
      }%`,
    )
    originRef.current = event.currentTarget
    setSelected(project)
  }

  useEffect(() => {
    const lenis = lenisRef.current
    if (lenis) {
      if (selected) lenis.stop()
      else lenis.start()
    } else {
      // Reduced motion has no Lenis instance; lock native scroll instead.
      document.body.style.overflow = selected ? 'hidden' : ''
    }
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
    }
  }, [selected, lenisRef])

  useEffect(() => {
    if (selected) closeRef.current?.focus()
  }, [selected])

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key !== 'Tab' || !panelRef.current) return
    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <section id="project" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeInSection>
          <SectionHeading index="03" kicker="Karya terpilih" title="Project" />

          <div role="group" aria-label="Filter proyek" className="mb-6 flex flex-wrap gap-2">
            {FILTERS.map((item) => (
              <motion.button
                {...press}
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`min-h-11 rounded-full border px-4 text-sm font-medium transition-colors ${
                  filter === item
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line text-muted hover:border-white/35 hover:text-white'
                }`}
              >
                {item}
              </motion.button>
            ))}
          </div>
        </FadeInSection>

        <StaggerGroup className="grid gap-4 sm:grid-cols-2">
          {visible.map((project) => (
            <StaggerItem key={project.id} className="h-full">
              <ProjectCard project={project} onOpen={(event) => open(project, event)} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <AnimatePresence
        onExitComplete={() => {
          const origin = originRef.current
          if (origin && document.contains(origin)) origin.focus()
        }}
      >
        {selected && (
          <motion.div
            key="project-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.22, ease: EASE } }}
            transition={{ duration: 0.2 }}
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) close()
            }}
            onKeyDown={onKeyDown}
            className="fixed inset-0 z-[90] grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-2xl"
          >
            <motion.div
              key={selected.id}
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.22, ease: EASE } }}
              transition={{ duration: 0.3, ease: EASE }}
              style={{ transformOrigin: origin }}
              className="relative max-h-[85svh] w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0A0A0A]/95 text-ink"
            >
              <div data-lenis-prevent className="max-h-[85svh] overflow-y-auto">
                <div className="relative">
                  <ProjectMockup project={selected} />
                  <motion.button
                    {...press}
                    ref={closeRef}
                    type="button"
                    onClick={close}
                    aria-label="Tutup detail proyek"
                    className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60"
                  >
                    <X size={18} aria-hidden="true" />
                  </motion.button>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {selected.category}
                  </p>
                  <h3
                    id="project-dialog-title"
                    className="mt-2 font-display text-2xl font-extrabold tracking-tight"
                  >
                    {selected.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{selected.description}</p>

                  <ul className="mt-5 grid gap-2 text-sm">
                    {selected.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] size-1.5 shrink-0 rounded-full bg-white"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {selected.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {(selected.demo || selected.repo) && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {selected.demo && (
                        <motion.a
                          {...press}
                          href={selected.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-canvas"
                        >
                          Demo
                        </motion.a>
                      )}
                      {selected.repo && (
                        <motion.a
                          {...press}
                          href={selected.repo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm font-semibold"
                        >
                          Repo
                        </motion.a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
