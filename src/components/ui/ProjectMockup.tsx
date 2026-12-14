import type { ReactNode } from 'react'
import type { Project } from '../../data/portfolio'

const GLOWS: Record<Project['accent'], string> = {
  blue: 'radial-gradient(60% 50% at 70% 0%, rgb(255 255 255 / 0.14), transparent 70%)',
  violet: 'radial-gradient(60% 50% at 70% 0%, rgb(255 255 255 / 0.10), transparent 70%)',
}

function Chrome({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="w-full rounded-xl border border-white/15 bg-[#0A0A0A]/90 p-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.08)] backdrop-blur">
      <div className="mb-3 flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-white/40" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="size-1.5 rounded-full bg-white/25" />
        <span className="ml-2 h-1 w-14 rounded-full bg-white/20" />
        <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.16em] text-white/45">
          {label}
        </span>
      </div>
      {children}
    </div>
  )
}

export default function ProjectMockup({ project }: { project: Project }) {
  let ui: ReactNode

  switch (project.mockup) {
    case 'ledger':
      ui = (
        <Chrome label="ERP · Ledger">
          <div className="grid grid-cols-3 gap-1.5">
            {['Gram masuk', 'Buyback', 'Stok'].map((t, i) => (
              <div key={t} className="rounded-lg border border-white/12 bg-white/[0.05] p-2">
                <p className="text-[7px] uppercase tracking-wide text-white/45">{t}</p>
                <p className="mt-1 font-mono text-[10px] text-white">{['128.4g', '24', '3 cab'][i]}</p>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex h-16 items-end gap-1">
            {[42, 64, 36, 80, 52, 92, 60, 74, 46, 86].map((h, i) => (
              <span
                key={i}
                className={i % 3 === 0 ? 'flex-1 rounded-sm bg-white' : 'flex-1 rounded-sm bg-white/20'}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </Chrome>
      )
      break
    case 'service':
      ui = (
        <Chrome label="Posbakum · Antrian">
          {['Permohonan baru', 'Verifikasi berkas', 'Presensi', 'Pakta integritas'].map((row, i) => (
            <div
              key={row}
              className="mt-1.5 flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1.5 first:mt-0"
            >
              <span className={`size-1.5 shrink-0 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/30'}`} />
              <span className="text-[8px] text-white/75">{row}</span>
              <span className="ml-auto h-1 w-6 rounded-full bg-white/15" />
            </div>
          ))}
        </Chrome>
      )
      break
    case 'scanner':
      ui = (
        <div className="relative mx-auto aspect-square w-full max-w-[180px]">
          {[
            'left-0 top-0 border-l-2 border-t-2',
            'right-0 top-0 border-r-2 border-t-2',
            'bottom-0 left-0 border-b-2 border-l-2',
            'bottom-0 right-0 border-b-2 border-r-2',
          ].map((pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`absolute size-5 rounded-[2px] border-white ${pos}`}
            />
          ))}
          <span className="absolute inset-6 rounded-xl border border-dashed border-white/25" />
          <span className="absolute left-1/2 top-1/2 h-px w-3/4 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-white to-transparent" />
          <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
          <span className="absolute inset-x-6 bottom-7 rounded-full border border-white/15 bg-[#0A0A0A]/85 px-2 py-1 text-center font-mono text-[8px] text-white/75">
            botol plastik · 94%
          </span>
        </div>
      )
      break
    case 'reservation':
      ui = (
        <Chrome label="Cale Cafe · Meja">
          <div className="grid grid-cols-4 gap-1.5">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className={`aspect-square rounded-md ${
                  [2, 5, 9].includes(i) ? 'border border-white bg-white/25' : 'bg-white/10'
                }`}
              />
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-1.5">
            <span className="h-1 w-10 rounded-full bg-white/25" />
            <span className="ml-auto rounded-full border border-white/20 bg-white/10 px-2 py-0.5 font-mono text-[7px] text-white">
              WhatsApp terkirim
            </span>
          </div>
        </Chrome>
      )
      break
  }

  return (
    <div className="relative flex aspect-[16/11] w-full items-center justify-center overflow-hidden bg-[#080808] px-6">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
      />
      <div aria-hidden="true" className="absolute inset-0" style={{ background: GLOWS[project.accent] }} />
      <div className="relative w-full max-w-[260px] transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {ui}
      </div>
      <span aria-hidden="true" className="absolute right-4 top-4 size-1.5 rounded-full bg-white/70" />
    </div>
  )
}
