import { useState } from 'react'
import { Code2, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import FadeInSection from '../motion/FadeInSection'
import SectionHeading from './SectionHeading'

export default function About() {
  const { profile } = usePortfolio().data
  const [photoOk, setPhotoOk] = useState(true)

  const facts = [
    { label: 'Lokasi', value: profile.location, Icon: MapPin },
    { label: 'Pendidikan', value: profile.university, Icon: GraduationCap },
    { label: 'Fokus', value: profile.role, Icon: Code2 },
    { label: 'Status', value: profile.availability, Icon: Sparkles },
  ]

  return (
    <section id="tentang" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeInSection>
          <SectionHeading index="01" kicker="Kenalan dulu" title="Tentang saya" />

          <div className="grid items-start gap-8 md:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] md:gap-12">
            <figure className="glass group relative mx-auto w-full max-w-sm overflow-hidden p-2 md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-white/[0.04]">
                {photoOk ? (
                  <img
                    src={profile.photo}
                    alt={`Potret ${profile.name}`}
                    width={900}
                    height={943}
                    loading="lazy"
                    decoding="async"
                    onError={() => setPhotoOk(false)}
                    className="h-full w-full object-cover object-top grayscale contrast-[1.08] brightness-[0.96] transition-[filter] duration-500 ease-out group-hover:grayscale-0 group-hover:contrast-100 group-hover:brightness-100"
                  />
                ) : (
                  <div className="grid h-full w-full place-items-center">
                    <span className="font-display text-6xl font-extrabold tracking-[-0.04em] text-white/80">
                      {profile.initials}
                    </span>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/80 to-transparent"
                />
                <figcaption className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
                  {profile.name}
                </figcaption>
              </div>
            </figure>

            <div>
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="mt-4 text-[15px] leading-relaxed text-muted first:mt-0">
                  {paragraph}
                </p>
              ))}

              <dl className="glass mt-8 grid gap-x-6 gap-y-4 p-5 sm:grid-cols-2 sm:p-6">
                {facts.map(({ label, value, Icon }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-white/15 text-white">
                      <Icon size={14} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                        {label}
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-medium text-white">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
