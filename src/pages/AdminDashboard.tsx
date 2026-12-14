import { useState, type ReactNode } from 'react'
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Eye,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react'
import { usePortfolio } from '../context/PortfolioContext'
import type { PortfolioData } from '../data/portfolio'
import {
  loadGithubConfig,
  publishPortfolioFile,
  saveGithubConfig,
  serializePortfolio,
  type GithubConfig,
} from '../utils/githubSync'

const AUTH_KEY = 'admin-auth'
const PIN = (import.meta.env.VITE_ADMIN_PIN as string | undefined) ?? '2026'

const BTN =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-xs font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/[0.07] disabled:cursor-not-allowed disabled:opacity-40'
const BTN_PRIMARY =
  'inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-white px-4 text-xs font-semibold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40'
const INPUT =
  'mt-1 w-full rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-sm text-white outline-none transition-colors placeholder:text-dim focus:border-white/40'

function Field({
  label,
  value,
  onChange,
  multiline = false,
  type = 'text',
  className = '',
}: {
  label: string
  value: string
  onChange: (value: string) => void
  multiline?: boolean
  type?: string
  className?: string
}) {
  return (
    <label className={`block ${className}`}>
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">{label}</span>
      {multiline ? (
        <textarea
          value={value}
          rows={3}
          onChange={(event) => onChange(event.target.value)}
          className={INPUT}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={INPUT}
        />
      )}
    </label>
  )
}

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: readonly string[]
  onChange: (value: string) => void
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={INPUT}
      >
        {options.map((option) => (
          <option key={option} value={option} className="bg-[#050505]">
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}) {
  return (
    <label className="flex min-h-10 items-center gap-2 text-sm text-white">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="size-4 accent-white"
      />
      {label}
    </label>
  )
}

function IconBtn({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        onClick()
      }}
      className="grid size-8 place-items-center rounded-full border border-white/15 text-muted transition-colors hover:border-white/35 hover:text-white"
    >
      {children}
    </button>
  )
}

const toList = (value: string) =>
  value
    .split(',')
    .map((entry) => entry.trim())
    .filter(Boolean)

type EditorProps = { draft: PortfolioData; setDraft: (next: PortfolioData) => void }

function ProfileEditor({ draft, setDraft }: EditorProps) {
  const profile = draft.profile
  const update = (patch: Partial<PortfolioData['profile']>) =>
    setDraft({ ...draft, profile: { ...profile, ...patch } })

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Nama lengkap" value={profile.name} onChange={(name) => update({ name })} />
      <Field label="Nama pendek" value={profile.shortName} onChange={(shortName) => update({ shortName })} />
      <Field label="Inisial" value={profile.initials} onChange={(initials) => update({ initials })} />
      <Field label="Tagline / Role" value={profile.role} onChange={(role) => update({ role })} />
      <Field label="Fokus" value={profile.focus} onChange={(focus) => update({ focus })} />
      <Field
        label="Status ketersediaan"
        value={profile.availability}
        onChange={(availability) => update({ availability })}
      />
      <Field label="Email" value={profile.email} onChange={(email) => update({ email })} />
      <Field label="Lokasi" value={profile.location} onChange={(location) => update({ location })} />
      <Field label="Universitas" value={profile.university} onChange={(university) => update({ university })} />
      <Field label="GitHub URL" value={profile.github} onChange={(github) => update({ github })} />
      <Field
        label="GitHub handle"
        value={profile.githubHandle}
        onChange={(githubHandle) => update({ githubHandle })}
      />
      <Field label="Instagram URL" value={profile.instagram} onChange={(instagram) => update({ instagram })} />
      <Field label="URL CV" value={profile.cv} onChange={(cv) => update({ cv })} />
      <Field label="WhatsApp URL" value={profile.whatsapp} onChange={(whatsapp) => update({ whatsapp })} />
      <Field
        label="WhatsApp label"
        value={profile.whatsappLabel}
        onChange={(whatsappLabel) => update({ whatsappLabel })}
      />
      <Field label="Foto (URL)" value={profile.photo} onChange={(photo) => update({ photo })} />
      <Field
        label="Bio Hero"
        multiline
        className="sm:col-span-2"
        value={profile.heroBio}
        onChange={(heroBio) => update({ heroBio })}
      />
      <Field
        label="Tentang (satu paragraf per baris)"
        multiline
        className="sm:col-span-2"
        value={profile.about.join('\n')}
        onChange={(about) => update({ about: about.split('\n') })}
      />
    </div>
  )
}

function ProjectsEditor({ draft, setDraft }: EditorProps) {
  const { projects } = draft
  const update = (index: number, patch: Partial<PortfolioData['projects'][number]>) =>
    setDraft({
      ...draft,
      projects: projects.map((project, i) => (i === index ? { ...project, ...patch } : project)),
    })
  const remove = (index: number) =>
    setDraft({ ...draft, projects: projects.filter((_, i) => i !== index) })
  const move = (index: number, delta: number) => {
    const target = index + delta
    if (target < 0 || target >= projects.length) return
    const next = [...projects]
    ;[next[index], next[target]] = [next[target], next[index]]
    setDraft({ ...draft, projects: next })
  }
  const add = () =>
    setDraft({
      ...draft,
      projects: [
        ...projects,
        {
          id: `project-${Date.now()}`,
          title: 'Project Baru',
          category: 'Web',
          summary: '',
          description: '',
          highlights: [],
          stack: [],
          demo: '',
          repo: '',
          mockup: 'ledger',
          accent: 'blue',
          featured: false,
        },
      ],
    })

  return (
    <div className="grid gap-3">
      <button type="button" onClick={add} className={`${BTN_PRIMARY} justify-self-start`}>
        <Plus size={14} aria-hidden="true" />
        Tambah Project
      </button>

      {projects.map((project, index) => (
        <details key={project.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-2">
            <span className="text-sm font-semibold">
              {project.title || 'Tanpa judul'}
              {project.featured && (
                <span className="ml-2 rounded-full border border-white/20 px-2 py-0.5 font-mono text-[9px] uppercase text-white">
                  Featured
                </span>
              )}
            </span>
            <span className="flex items-center gap-1">
              <IconBtn label="Naik" onClick={() => move(index, -1)}>
                <ChevronUp size={14} aria-hidden="true" />
              </IconBtn>
              <IconBtn label="Turun" onClick={() => move(index, 1)}>
                <ChevronDown size={14} aria-hidden="true" />
              </IconBtn>
              <IconBtn label="Hapus" onClick={() => remove(index)}>
                <Trash2 size={14} aria-hidden="true" />
              </IconBtn>
            </span>
          </summary>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Field label="Judul" value={project.title} onChange={(title) => update(index, { title })} />
            <Select
              label="Kategori"
              value={project.category}
              options={['Web', 'Mobile & AI']}
              onChange={(value) => update(index, { category: value as PortfolioData['projects'][number]['category'] })}
            />
            <Field
              label="Ringkasan"
              multiline
              className="sm:col-span-2"
              value={project.summary}
              onChange={(summary) => update(index, { summary })}
            />
            <Field
              label="Deskripsi"
              multiline
              className="sm:col-span-2"
              value={project.description}
              onChange={(description) => update(index, { description })}
            />
            <Field
              label="Highlights (satu per baris)"
              multiline
              className="sm:col-span-2"
              value={project.highlights.join('\n')}
              onChange={(value) => update(index, { highlights: value.split('\n').filter(Boolean) })}
            />
            <Field
              label="Tech tags (pisahkan dengan koma)"
              className="sm:col-span-2"
              value={project.stack.join(', ')}
              onChange={(value) => update(index, { stack: toList(value) })}
            />
            <Field label="Demo URL" value={project.demo} onChange={(demo) => update(index, { demo })} />
            <Field label="Repo URL" value={project.repo} onChange={(repo) => update(index, { repo })} />
            <Select
              label="Mockup"
              value={project.mockup}
              options={['ledger', 'service', 'scanner', 'reservation']}
              onChange={(value) => update(index, { mockup: value as PortfolioData['projects'][number]['mockup'] })}
            />
            <Select
              label="Accent"
              value={project.accent}
              options={['blue', 'violet']}
              onChange={(value) => update(index, { accent: value as PortfolioData['projects'][number]['accent'] })}
            />
            <Toggle
              label="Featured"
              checked={project.featured}
              onChange={(featured) => update(index, { featured })}
            />
          </div>
        </details>
      ))}
    </div>
  )
}

function ExperienceEditor({ draft, setDraft }: EditorProps) {
  const { experience, education } = draft
  const update = (index: number, patch: Partial<PortfolioData['experience'][number]>) =>
    setDraft({
      ...draft,
      experience: experience.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    })
  const remove = (index: number) =>
    setDraft({ ...draft, experience: experience.filter((_, i) => i !== index) })
  const add = () =>
    setDraft({
      ...draft,
      experience: [
        ...experience,
        {
          role: 'Peran Baru',
          org: 'Organisasi',
          location: 'Malang',
          kind: 'Freelance',
          description: '',
          tags: [],
        },
      ],
    })
  const updateEducation = (patch: Partial<PortfolioData['education']>) =>
    setDraft({ ...draft, education: { ...education, ...patch } })

  return (
    <div className="grid gap-6">
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold">Experience</h3>
          <button type="button" onClick={add} className={BTN}>
            <Plus size={14} aria-hidden="true" />
            Tambah
          </button>
        </div>
        {experience.map((item, index) => (
          <details key={`${item.org}-${index}`} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2">
              <span className="text-sm font-semibold">
                {item.role || 'Tanpa peran'} · {item.org}
              </span>
              <span className="flex items-center gap-1">
                <IconBtn label="Hapus" onClick={() => remove(index)}>
                  <Trash2 size={14} aria-hidden="true" />
                </IconBtn>
              </span>
            </summary>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Field label="Peran" value={item.role} onChange={(role) => update(index, { role })} />
              <Field label="Organisasi" value={item.org} onChange={(org) => update(index, { org })} />
              <Field label="Lokasi" value={item.location} onChange={(location) => update(index, { location })} />
              <Select
                label="Jenis"
                value={item.kind}
                options={['Freelance', 'Internship', 'Education']}
                onChange={(value) => update(index, { kind: value as PortfolioData['experience'][number]['kind'] })}
              />
              <Field
                label="Deskripsi"
                multiline
                className="sm:col-span-2"
                value={item.description}
                onChange={(description) => update(index, { description })}
              />
              <Field
                label="Tags (pisahkan dengan koma)"
                className="sm:col-span-2"
                value={item.tags.join(', ')}
                onChange={(value) => update(index, { tags: toList(value) })}
              />
            </div>
          </details>
        ))}
      </div>

      <div className="grid gap-3">
        <h3 className="font-display text-lg font-bold">Education</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Gelar" value={education.degree} onChange={(degree) => updateEducation({ degree })} />
          <Field label="Sekolah" value={education.school} onChange={(school) => updateEducation({ school })} />
          <Field label="Lokasi" value={education.location} onChange={(location) => updateEducation({ location })} />
          <Field
            label="Tags (pisahkan dengan koma)"
            value={education.tags.join(', ')}
            onChange={(value) => updateEducation({ tags: toList(value) })}
          />
          <Field
            label="Deskripsi"
            multiline
            className="sm:col-span-2"
            value={education.description}
            onChange={(description) => updateEducation({ description })}
          />
        </div>
      </div>
    </div>
  )
}

function SkillsEditor({ draft, setDraft }: EditorProps) {
  const { skillGroups } = draft
  const update = (index: number, patch: Partial<PortfolioData['skillGroups'][number]>) =>
    setDraft({
      ...draft,
      skillGroups: skillGroups.map((group, i) => (i === index ? { ...group, ...patch } : group)),
    })
  const remove = (index: number) =>
    setDraft({ ...draft, skillGroups: skillGroups.filter((_, i) => i !== index) })
  const add = () =>
    setDraft({
      ...draft,
      skillGroups: [
        ...skillGroups,
        { id: `group-${Date.now()}`, title: 'Kategori Baru', blurb: '', skills: [] },
      ],
    })

  return (
    <div className="grid gap-3">
      <button type="button" onClick={add} className={`${BTN_PRIMARY} justify-self-start`}>
        <Plus size={14} aria-hidden="true" />
        Tambah Kategori
      </button>
      {skillGroups.map((group, index) => (
        <div key={group.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold">{group.title || 'Tanpa judul'}</span>
            <IconBtn label="Hapus" onClick={() => remove(index)}>
              <Trash2 size={14} aria-hidden="true" />
            </IconBtn>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Field label="Judul" value={group.title} onChange={(title) => update(index, { title })} />
            <Field label="Blurb" value={group.blurb} onChange={(blurb) => update(index, { blurb })} />
            <Field
              label="Tech stack (pisahkan dengan koma)"
              className="sm:col-span-2"
              value={group.skills.join(', ')}
              onChange={(value) => update(index, { skills: toList(value) })}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

const TABS = [
  { id: 'profile', label: 'Profil & Hero' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience & Education' },
  { id: 'skills', label: 'Skills' },
] as const
type Tab = (typeof TABS)[number]['id']

export default function AdminDashboard() {
  const { data, saveDraft, resetDraft } = usePortfolio()
  const [authed, setAuthed] = useState(() => localStorage.getItem(AUTH_KEY) === '1')
  const [login, setLogin] = useState(() => ({ pin: '', ...loadGithubConfig() }))
  const [authError, setAuthError] = useState('')
  const [tab, setTab] = useState<Tab>('profile')
  const [draft, setDraft] = useState<PortfolioData>(data)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  const flash = (message: string) => {
    setStatus(message)
    window.setTimeout(() => setStatus((current) => (current === message ? '' : current)), 3600)
  }

  const submitLogin = (event: React.FormEvent) => {
    event.preventDefault()
    if (login.pin !== PIN) {
      setAuthError('PIN salah. Coba lagi.')
      return
    }
    saveGithubConfig({ token: login.token, owner: login.owner, repo: login.repo })
    localStorage.setItem(AUTH_KEY, '1')
    setAuthError('')
    setAuthed(true)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_KEY)
    setAuthed(false)
  }

  const save = () => {
    saveDraft(draft)
    flash('Draf tersimpan. Lihat hasilnya di halaman utama.')
  }

  const discard = () => {
    resetDraft()
    setDraft(data)
    flash('Draf dihapus, kembali ke data default.')
  }

  const download = () => {
    const blob = new Blob([serializePortfolio(draft)], { type: 'text/typescript' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'portfolio.ts'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(serializePortfolio(draft))
      flash('portfolio.ts disalin ke clipboard.')
    } catch {
      flash('Gagal menyalin. Gunakan tombol Download.')
    }
  }

  const publish = async () => {
    const config: GithubConfig = loadGithubConfig()
    if (!config.token || !config.owner || !config.repo) {
      flash('Lengkapi token, owner, dan repo GitHub saat login.')
      return
    }
    setBusy(true)
    flash('Menerbitkan ke GitHub...')
    try {
      const result = await publishPortfolioFile(config, serializePortfolio(draft))
      flash(`Berhasil dipublikasikan: ${result.commit.html_url}`)
    } catch (error) {
      flash(error instanceof Error ? error.message : 'Gagal menerbitkan.')
    } finally {
      setBusy(false)
    }
  }

  if (!authed) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#050505] px-4 text-white">
        <form onSubmit={submitLogin} className="glass w-full max-w-md p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-white font-mono text-[11px] font-semibold text-black">
              RS
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Portfolio</p>
              <h1 className="text-lg font-bold">Admin Access</h1>
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            <Field
              label="PIN akses"
              type="password"
              value={login.pin}
              onChange={(pin) => setLogin({ ...login, pin })}
            />
            <div className="border-t border-white/10 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
                Opsional · Publish ke GitHub
              </p>
              <div className="mt-3 grid gap-3">
                <Field
                  label="GitHub Personal Access Token"
                  type="password"
                  value={login.token}
                  onChange={(token) => setLogin({ ...login, token })}
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    label="Repo owner"
                    value={login.owner}
                    onChange={(owner) => setLogin({ ...login, owner })}
                  />
                  <Field
                    label="Repo name"
                    value={login.repo}
                    onChange={(repo) => setLogin({ ...login, repo })}
                  />
                </div>
              </div>
            </div>

            {authError && (
              <p role="alert" className="text-sm text-white/80">
                {authError}
              </p>
            )}

            <button type="submit" className={BTN_PRIMARY}>
              Masuk
            </button>
            <a href="/" className={`${BTN} no-underline`}>
              Kembali ke website
            </a>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#050505]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-white font-mono text-[11px] font-semibold text-black">
              {data.profile.initials}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dim">Portfolio</p>
              <p className="text-sm font-bold">Admin Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a href="/" className={`${BTN} no-underline`}>
              <Eye size={14} aria-hidden="true" />
              Lihat Web
            </a>
            <button type="button" onClick={logout} className={BTN}>
              <LogOut size={14} aria-hidden="true" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 lg:grid-cols-[220px_1fr]">
        <aside className="glass self-start p-2 lg:sticky lg:top-20">
          <nav aria-label="Tab editor" className="grid gap-1">
            {TABS.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => setTab(entry.id)}
                aria-current={tab === entry.id ? 'page' : undefined}
                className={`min-h-10 rounded-xl px-3 text-left text-sm font-medium transition-colors ${
                  tab === entry.id ? 'bg-white/[0.12] text-white' : 'text-muted hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                {entry.label}
              </button>
            ))}
          </nav>

          <div className="mt-2 grid gap-1.5 border-t border-white/10 p-2">
            <button type="button" onClick={save} className={BTN_PRIMARY}>
              <Save size={14} aria-hidden="true" />
              Simpan Draf
            </button>
            <button type="button" onClick={publish} disabled={busy} className={BTN}>
              <Upload size={14} aria-hidden="true" />
              Publish ke GitHub
            </button>
            <button type="button" onClick={download} className={BTN}>
              <Download size={14} aria-hidden="true" />
              Download
            </button>
            <button type="button" onClick={copy} className={BTN}>
              <Copy size={14} aria-hidden="true" />
              Copy
            </button>
            <button type="button" onClick={discard} className={BTN}>
              <RotateCcw size={14} aria-hidden="true" />
              Reset Draf
            </button>
          </div>
        </aside>

        <main className="glass min-w-0 p-4 sm:p-6">
          {tab === 'profile' && <ProfileEditor draft={draft} setDraft={setDraft} />}
          {tab === 'projects' && <ProjectsEditor draft={draft} setDraft={setDraft} />}
          {tab === 'experience' && <ExperienceEditor draft={draft} setDraft={setDraft} />}
          {tab === 'skills' && <SkillsEditor draft={draft} setDraft={setDraft} />}
        </main>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`glass-strong fixed bottom-6 left-1/2 z-30 max-w-[90vw] -translate-x-1/2 rounded-full px-4 py-2 text-sm font-medium text-white transition-all duration-300 ${
          status ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Check size={14} aria-hidden="true" />
          {status}
        </span>
      </div>
    </div>
  )
}
