import { Database, Monitor, Server, Wrench } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import type { SkillGroup } from '../../data/portfolio'
import FadeInSection from '../motion/FadeInSection'
import { StaggerGroup, StaggerItem } from '../motion/Stagger'
import TiltGlassCard from '../motion/TiltGlassCard'
import SectionHeading from './SectionHeading'

const ICONS: Record<string, typeof Monitor> = {
  frontend: Monitor,
  backend: Server,
  database: Database,
  tools: Wrench,
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const Icon = ICONS[group.id] ?? Wrench

  return (
    <TiltGlassCard
      as="article"
      className="glass h-full p-6 transition-[background-color,border-color] duration-300 hover:border-white/35 hover:bg-white/[0.07]"
    >
      <div className="relative flex items-center justify-between">
        <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/[0.04] text-white">
          <Icon size={18} aria-hidden="true" />
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-dim">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <h3 className="relative mt-5 font-display text-lg font-bold tracking-[-0.02em]">
        {group.title}
      </h3>
      <p className="relative mt-1 text-[13px] leading-relaxed text-muted">{group.blurb}</p>
      <ul className="relative mt-4 flex flex-wrap gap-1.5">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-white/12 px-2.5 py-1 font-mono text-[10px] tracking-[0.04em] text-muted"
          >
            {skill}
          </li>
        ))}
      </ul>
    </TiltGlassCard>
  )
}

export default function Skills() {
  const { skillGroups } = usePortfolio().data
  return (
    <section id="keahlian" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeInSection>
          <SectionHeading index="02" kicker="Yang saya pakai" title="Keahlian" />
        </FadeInSection>

        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <StaggerItem key={group.id} className="h-full">
              <SkillCard group={group} index={index} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  )
}
