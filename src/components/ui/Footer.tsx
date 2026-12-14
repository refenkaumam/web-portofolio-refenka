import type { MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { usePortfolio } from '../../context/PortfolioContext'
import { useSectionNavigation } from '../../hooks/useSectionNavigation'
import { press } from '../motion/press'
import { CopyEmail, SocialLinks } from './Contact'

export default function Footer() {
  const { profile, navLinks } = usePortfolio().data
  const { navigate } = useSectionNavigation()
  const go = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    navigate(event.currentTarget.hash)
  }

  return (
    <footer className="relative z-10 px-4 pb-6 pt-4 sm:px-6">
      <div className="glass mx-auto max-w-5xl rounded-3xl p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold tracking-[-0.02em]">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">
              {profile.role} · {profile.location}
            </p>
            <div className="mt-4">
              <CopyEmail />
            </div>
          </div>

          <nav aria-label="Navigasi footer">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Navigasi</p>
            <ul className="mt-1 grid grid-cols-2 gap-x-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <motion.a
                    {...press}
                    href={`#${link.id}`}
                    onClick={go}
                    className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-white"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-dim">Tautan</p>
            <SocialLinks className="mt-2" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-dim">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <motion.a
            {...press}
            href="#beranda"
            onClick={go}
            className="inline-flex min-h-11 items-center gap-1.5 transition-colors hover:text-white"
          >
            Kembali ke atas
            <ArrowUp size={14} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </footer>
  )
}
