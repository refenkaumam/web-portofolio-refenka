import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Mail } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import FadeInSection from '../motion/FadeInSection'
import { press } from '../motion/press'
import SectionHeading from './SectionHeading'

function legacyCopy(text: string) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.className = 'fixed left-[-9999px] top-0'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  area.remove()
  return ok
}

export function CopyEmail({ className = '' }: { className?: string }) {
  const { profile } = usePortfolio().data
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copy = async () => {
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
        ok = true
      } else {
        ok = legacyCopy(profile.email)
      }
    } catch {
      ok = legacyCopy(profile.email)
    }
    setStatus(ok ? 'copied' : 'error')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus('idle'), 2600)
  }

  return (
    <>
      <motion.button
        {...press}
        type="button"
        onClick={copy}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-sm font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.07] ${className}`}
      >
        <Mail size={15} aria-hidden="true" />
        {profile.email}
        <Copy size={13} aria-hidden="true" className="text-muted" />
      </motion.button>
      <div
        role="status"
        aria-live="polite"
        className={`glass-strong fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full px-4 py-2 text-sm font-medium text-white transition-all duration-300 ${
          status === 'idle' ? 'pointer-events-none translate-y-2 opacity-0' : 'opacity-100'
        }`}
      >
        {status === 'copied'
          ? 'Email berhasil disalin'
          : status === 'error'
            ? 'Gagal menyalin email'
            : ''}
      </div>
    </>
  )
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="size-4"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9 8.8c.2 2.6 2.6 5 5.2 5.2l1-1.4-1.8-.9-.9.7c-.9-.4-1.7-1.2-2.1-2.1l.7-.9-.9-1.8L9 8.8z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="size-4"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="size-4"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  const { profile } = usePortfolio().data
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <motion.a
        {...press}
        href={profile.whatsapp}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.07]"
      >
        <WhatsAppIcon />
        WhatsApp
      </motion.a>
      <motion.a
        {...press}
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.07]"
      >
        <GitHubIcon />
        GitHub
      </motion.a>
      {profile.instagram && (
        <motion.a
          {...press}
          href={profile.instagram}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-sm font-medium text-white transition-colors hover:border-white/35 hover:bg-white/[0.07]"
        >
          <InstagramIcon />
          Instagram
        </motion.a>
      )}
    </div>
  )
}

export default function Contact() {
  const { profile } = usePortfolio().data
  return (
    <section id="kontak" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeInSection>
          <SectionHeading index="05" kicker="Kontak" title="Mari terhubung" />

          <div className="glass p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h3 className="text-balance font-display text-2xl font-extrabold sm:text-3xl">
                Punya proyek atau peran yang cocok?
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                Saya terbuka untuk pekerjaan full-stack, kontrak, dan kolaborasi jarak jauh. Salin
                email, atau hubungi langsung lewat WhatsApp.
              </p>
              <div className="mt-6">
                <CopyEmail />
              </div>
              <SocialLinks className="mt-3" />
            </div>

            <dl className="grid content-start gap-4 text-sm">
              {[
                { label: 'Lokasi', value: profile.location },
                { label: 'WhatsApp', value: profile.whatsappLabel },
                { label: 'GitHub', value: profile.githubHandle },
                { label: 'Status', value: profile.availability },
              ].map((row) => (
                <div key={row.label} className="border-t border-white/10 pt-3 first:border-0 first:pt-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                    {row.label}
                  </dt>
                  <dd className="mt-0.5 font-medium text-white">{row.value}</dd>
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
