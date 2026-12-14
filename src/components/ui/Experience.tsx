import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, GraduationCap } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import FadeInSection from '../motion/FadeInSection'
import SectionHeading from './SectionHeading'

export default function Experience() {
  const { experience, education } = usePortfolio().data
  const items = [
    ...experience,
    {
      role: education.degree,
      org: education.school,
      location: education.location,
      kind: 'Education' as const,
      description: education.description,
      tags: education.tags,
    },
  ]
  const timeline = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timeline,
    offset: ['start 0.8', 'end 0.5'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  return (
    <section id="pengalaman" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeInSection>
          <SectionHeading index="04" kicker="Perjalanan" title="Pengalaman & pendidikan" />
        </FadeInSection>

        <div ref={timeline} className="relative">
          <span aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-white/10" />
          <motion.span
            aria-hidden="true"
            style={reduced ? { scaleY: 1 } : { scaleY }}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-white"
          />

          <ol className="space-y-5">
            {items.map((item) => (
              <li key={`${item.org}-${item.role}`} className="relative pl-10">
                <span className="absolute left-[5px] top-6 grid size-3.5 place-items-center rounded-full border border-white/25 bg-canvas">
                  <span className="size-1.5 rounded-full bg-white" />
                </span>

                <article className="glass p-5 transition-[background-color,border-color] duration-300 hover:border-white/35 hover:bg-white/[0.07] sm:p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white">
                      {item.kind === 'Education' ? (
                        <GraduationCap size={12} aria-hidden="true" />
                      ) : (
                        <Briefcase size={12} aria-hidden="true" />
                      )}
                      {item.kind}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                      {item.location}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold tracking-[-0.02em]">{item.role}</h3>
                  <p className="text-sm font-medium text-muted">{item.org}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.description}</p>

                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
