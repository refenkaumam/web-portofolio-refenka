import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react'
import { useMotionPreference } from '../../hooks/useMotionPreference'
import { useGlassTilt } from '../../hooks/useGlassTilt'

const SPOTLIGHT =
  'radial-gradient(280px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.08), transparent 70%)'

type Props<E extends ElementType> = {
  as?: E
  className?: string
  children?: ReactNode
} & Omit<ComponentPropsWithoutRef<E>, 'as' | 'className' | 'children'>

// Glass surface with cursor spotlight and a subtle 3D tilt, applied to any tag.
export default function TiltGlassCard<E extends ElementType = 'div'>({
  as,
  className = '',
  children,
  ...rest
}: Props<E>) {
  const { fine } = useMotionPreference()
  const tilt = useGlassTilt<HTMLElement>(!fine)
  const Tag: ElementType = as ?? 'div'

  return (
    <Tag
      {...rest}
      ref={tilt.ref}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`group relative overflow-hidden will-change-transform ${className}`}
    >
      <span
        aria-hidden="true"
        style={{ background: SPOTLIGHT }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </Tag>
  )
}
