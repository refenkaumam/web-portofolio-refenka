import { useEffect, useMemo, useRef, useState, type ElementType } from 'react'
import { motion, type TargetAndTransition } from 'framer-motion'
import { useMotionPreference } from '../../hooks/useMotionPreference'

type KeyframeValues = Record<string, string | number>
type EasingInput = ((t: number) => number) | [number, number, number, number]

export type BlurTextProps = {
  text?: string
  effect?: 'focus' | 'drift'
  animateBy?: 'words' | 'letters'
  direction?: 'top' | 'bottom'
  staggerFrom?: 'first' | 'center' | 'last'
  trigger?: 'load' | 'view'
  delay?: number
  /** Extra delay before the first word starts, in ms. */
  startDelay?: number
  stepDuration?: number
  loop?: boolean
  loopDelay?: number
  blur?: number
  distance?: number
  color?: string
  fromColor?: string
  focusOnHover?: boolean
  threshold?: number
  rootMargin?: string
  animationFrom?: KeyframeValues
  animationTo?: KeyframeValues[]
  easing?: EasingInput
  className?: string
  onAnimationComplete?: () => void
  as?: 'p' | 'h1' | 'h2' | 'h3'
}

function buildKeyframes(from: KeyframeValues, steps: KeyframeValues[]) {
  const keys = new Set([...Object.keys(from), ...steps.flatMap((step) => Object.keys(step))])
  const keyframes: Record<string, (string | number)[]> = {}
  keys.forEach((key) => {
    const first = from[key] ?? steps.find((step) => step[key] !== undefined)?.[key] ?? 0
    keyframes[key] = [first, ...steps.map((step) => step[key] ?? first)]
  })
  return keyframes
}

export default function BlurText({
  text = '',
  effect = 'focus',
  animateBy = 'words',
  direction = 'top',
  staggerFrom = 'first',
  trigger = 'load',
  delay = 90,
  startDelay = 0,
  stepDuration = 0.35,
  loop = false,
  loopDelay = 0,
  blur = 8,
  distance = 36,
  color,
  fromColor,
  focusOnHover = false,
  threshold = 0.2,
  rootMargin = '0px',
  animationFrom,
  animationTo,
  easing = [0.16, 1, 0.3, 1],
  className = '',
  onAnimationComplete,
  as = 'p',
}: BlurTextProps) {
  const { fine: finePointer, reduced } = useMotionPreference()
  const containerRef = useRef<HTMLElement | null>(null)
  const setContainer = (node: HTMLElement | null) => {
    containerRef.current = node
  }
  const loopTimer = useRef<number | undefined>(undefined)
  const completedCycle = useRef(-1)
  const [inView, setInView] = useState(trigger === 'load')
  const [cycle, setCycle] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)

  const segments = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : text.split('')),
    [animateBy, text],
  )

  const fromSnapshot = useMemo<KeyframeValues>(() => {
    if (animationFrom) return animationFrom
    const snapshot: KeyframeValues = {
      filter: `blur(${blur}px)`,
      opacity: 0,
      y: direction === 'top' ? -distance : distance,
    }
    if (fromColor) snapshot.color = fromColor
    return snapshot
  }, [animationFrom, blur, direction, distance, fromColor])

  const toSnapshots = useMemo<KeyframeValues[]>(() => {
    if (animationTo) return animationTo
    const final: KeyframeValues = { filter: 'blur(0px)', opacity: 1, y: 0 }
    if (color) final.color = color
    if (effect === 'drift') return [final]
    return [
      { filter: `blur(${Math.max(blur / 2, 0.5)}px)`, opacity: 0.55, y: direction === 'top' ? 2 : -2 },
      final,
    ]
  }, [animationTo, blur, color, direction, effect])

  const keyframes = useMemo(() => buildKeyframes(fromSnapshot, toSnapshots), [fromSnapshot, toSnapshots])
  const stepCount = toSnapshots.length + 1
  const totalDuration = stepDuration * (stepCount - 1)
  const times = Array.from({ length: stepCount }, (_, index) =>
    stepCount === 1 ? 0 : index / (stepCount - 1),
  )

  const stagger = (index: number) => {
    if (staggerFrom === 'last') return segments.length - 1 - index
    if (staggerFrom === 'center') return Math.abs(index - (segments.length - 1) / 2)
    return index
  }
  const maxStagger = segments.length ? Math.max(...segments.map((_, index) => stagger(index))) : -1

  useEffect(() => {
    if (trigger !== 'view' || reduced || !containerRef.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { threshold, rootMargin },
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [reduced, rootMargin, threshold, trigger])

  useEffect(() => () => window.clearTimeout(loopTimer.current), [])

  const handleComplete = (index: number) => {
    if (stagger(index) !== maxStagger || completedCycle.current === cycle) return
    completedCycle.current = cycle
    if (loop) {
      loopTimer.current = window.setTimeout(() => setCycle((value) => value + 1), loopDelay)
    } else {
      onAnimationComplete?.()
    }
  }

  const Tag: ElementType = as
  const canHover = focusOnHover && finePointer

  if (reduced) {
    return <Tag className={className}>{text}</Tag>
  }

  return (
    <Tag
      ref={setContainer}
      className={className}
      onPointerLeave={canHover ? () => setHovered(null) : undefined}
    >
      {segments.map((segment, index) => {
        const content = (
          <>
            {segment === ' ' ? '\u00A0' : segment}
            {animateBy === 'words' && index < segments.length - 1 ? '\u00A0' : ''}
          </>
        )
        const isDimmed = canHover && hovered !== null && hovered !== index
        const isFocused = canHover && hovered === index

        return (
          <motion.span
            key={`${cycle}-${index}`}
            initial={fromSnapshot as TargetAndTransition}
            animate={(inView ? keyframes : fromSnapshot) as TargetAndTransition}
            transition={{
              duration: totalDuration,
              times,
              ease: easing,
              delay: (startDelay + stagger(index) * delay) / 1000,
            }}
            onAnimationComplete={() => handleComplete(index)}
            style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
          >
            {canHover ? (
              <motion.span
                onPointerEnter={() => setHovered(index)}
                animate={{
                  filter: isDimmed ? 'blur(4px)' : 'blur(0px)',
                  opacity: isDimmed ? 0.35 : 1,
                  scale: isFocused ? 1.04 : 1,
                }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                style={{ display: 'inline-block' }}
              >
                {content}
              </motion.span>
            ) : (
              content
            )}
          </motion.span>
        )
      })}
    </Tag>
  )
}
