import BlurText from '../motion/BlurText'

export default function SectionHeading({
  index,
  kicker,
  title,
}: {
  index: string
  kicker: string
  title: string
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            <span className="font-semibold text-white">({index})</span>
            {kicker}
          </p>
          <BlurText
            as="h2"
            text={title}
            trigger="view"
            animateBy="words"
            effect="focus"
            blur={6}
            distance={24}
            delay={70}
            stepDuration={0.35}
            className="mt-3 text-balance font-display text-3xl font-extrabold sm:text-4xl"
          />
        </div>
        <span aria-hidden="true" className="hidden font-mono text-[10px] tracking-[0.2em] text-dim sm:block">
          {index} / 06
        </span>
      </div>
    </div>
  )
}
