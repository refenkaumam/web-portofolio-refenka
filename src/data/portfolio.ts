export type ProfileData = {
  name: string
  shortName: string
  initials: string
  role: string
  focus: string
  availability: string
  location: string
  university: string
  email: string
  whatsapp: string
  whatsappLabel: string
  github: string
  githubHandle: string
  instagram: string
  photo: string
  cv: string
  heroBio: string
  about: string[]
}

export type NavLink = { id: string; label: string }

export type SkillGroup = {
  id: string
  title: string
  blurb: string
  skills: string[]
}

export type ProjectCategory = 'Web' | 'Mobile & AI'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  summary: string
  description: string
  highlights: string[]
  stack: string[]
  demo: string
  repo: string
  mockup: 'ledger' | 'service' | 'scanner' | 'reservation'
  accent: 'blue' | 'violet'
  featured: boolean
}

export type ExperienceKind = 'Freelance' | 'Internship' | 'Education'

export type ExperienceItem = {
  role: string
  org: string
  location: string
  kind: ExperienceKind
  description: string
  tags: string[]
}

export type EducationItem = {
  degree: string
  school: string
  location: string
  description: string
  tags: string[]
}

export type PortfolioData = {
  profile: ProfileData
  navLinks: NavLink[]
  skillGroups: SkillGroup[]
  projects: Project[]
  experience: ExperienceItem[]
  education: EducationItem
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Refenka Shidqi Umam Putra',
    shortName: 'Refenka Umam',
    initials: 'RS',
    role: 'Full-Stack Web Developer',
    focus: 'Full-Stack Web & Systems',
    availability: 'Available for Work',
    location: 'Malang, Indonesia',
    university: 'BINUS University Malang',
    email: 'umamrefenka@gmail.com',
    whatsapp: 'https://wa.me/6282264687297',
    whatsappLabel: '+62 822-6468-7297',
    github: 'https://github.com/refenkaumam',
    githubHandle: 'refenkaumam',
    instagram: '',
    photo: '/images/portrait-clean.webp',
    cv: '/cv.pdf',
    heroBio:
      'Saya membangun produk web end-to-end: dari skema data dan API sampai antarmuka yang cepat, rapi, dan enak dipakai.',
    about: [
      'Saya Refenka Shidqi Umam, full-stack web developer yang tinggal di Malang. Saya menempuh studi Computer Science di BINUS University Malang sambil mengerjakan proyek nyata untuk klien.',
      'Sistem yang sudah saya bangun mencakup ERP toko emas multi-cabang, layanan hukum digital Pengadilan Negeri Malang, pemindai sampah berbasis AI, dan website kafe dengan alur reservasi. Saya nyaman bekerja dari backend dan database sampai detail UI serta motion.',
      'Di luar coding, saya mengelola konten digital untuk brand lokal dan menulis Expert Advisor MQL5 dengan manajemen risiko yang ketat.',
    ],
  },
  navLinks: [
    { id: 'beranda', label: 'Beranda' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'keahlian', label: 'Keahlian' },
    { id: 'project', label: 'Project' },
    { id: 'pengalaman', label: 'Pengalaman' },
    { id: 'kontak', label: 'Kontak' },
  ],
  skillGroups: [
    {
      id: 'frontend',
      title: 'Frontend',
      blurb: 'Antarmuka yang responsif, aksesibel, dan halus.',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'Jetpack Compose', 'HTML/CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      blurb: 'API yang jelas, aman, dan mudah dirawat.',
      skills: ['Go', 'Fiber', 'REST API', 'Gemini API', 'WhatsApp API'],
    },
    {
      id: 'database',
      title: 'Database',
      blurb: 'Skema relasional untuk data yang konsisten.',
      skills: ['MySQL', 'SQL', 'Relational Modeling'],
    },
    {
      id: 'tools',
      title: 'Tools',
      blurb: 'Alat kerja harian dari desain sampai rilis.',
      skills: ['Docker', 'Git', 'GitHub', 'Figma', 'Vite'],
    },
  ],
  projects: [
    {
      id: 'bulan-purnama',
      title: 'Bulan Purnama Gold ERP',
      category: 'Web',
      summary: 'ERP multi-cabang untuk kasir buyback, peleburan, dan stok emas per gram.',
      description:
        'Sistem ERP toko emas yang menyatukan kasir buyback, proses peleburan, dan stok per gram dalam satu ledger idempoten. Dipakai lintas cabang dengan hak akses berbeda untuk kasir, gudang, dan pemilik.',
      highlights: [
        'Ledger idempoten untuk transaksi buyback',
        'Stok per gram tersinkron antar cabang',
        'Peran akses untuk kasir, gudang, dan pemilik',
      ],
      stack: ['Go Fiber', 'React', 'TypeScript', 'MySQL'],
      demo: '',
      repo: '',
      mockup: 'ledger',
      accent: 'blue',
      featured: true,
    },
    {
      id: 'sip-posbakum',
      title: 'SIP Posbakum PN Malang',
      category: 'Web',
      summary: 'Layanan bantuan hukum digital untuk Pengadilan Negeri Malang.',
      description:
        'Layanan hukum digital Pengadilan Negeri Malang: pengajuan bantuan hukum, presensi, pakta integritas, dan jejak audit dalam satu alur multi-role.',
      highlights: [
        'Multi-role: pemohon, petugas, dan admin',
        'Presensi dan pakta integritas digital',
        'Jejak audit tiap permohonan',
      ],
      stack: ['React', 'TypeScript', 'Go Fiber', 'Docker'],
      demo: '',
      repo: '',
      mockup: 'service',
      accent: 'violet',
      featured: false,
    },
    {
      id: 'xetor',
      title: 'Xetor AI Waste Scanner',
      category: 'Mobile & AI',
      summary: 'Aplikasi mobile pemindai sampah botol plastik dan kaleng.',
      description:
        'Pemindai sampah berbasis kamera untuk botol plastik dan kaleng. Klasifikasi material berjalan dengan model multimodal, lalu hasilnya langsung masuk ke alur daur ulang.',
      highlights: [
        'Kamera langsung dengan klasifikasi material',
        'Hasil scan masuk alur daur ulang',
        'Antarmuka Jetpack Compose yang ringan',
      ],
      stack: ['Kotlin', 'Jetpack Compose', 'Go', 'Gemini'],
      demo: '',
      repo: '',
      mockup: 'scanner',
      accent: 'violet',
      featured: false,
    },
    {
      id: 'cale-cafe',
      title: 'Cale Cafe Malang Website',
      category: 'Web',
      summary: 'Website kafe dengan alur reservasi meja lewat WhatsApp.',
      description:
        'Situs kafe dan alur reservasi WhatsApp: pengunjung memilih meja, lalu konfirmasi terkirim otomatis. Halaman promo dibuat ringan agar cepat dibuka dari ponsel.',
      highlights: [
        'Pemilih meja interaktif',
        'Konfirmasi otomatis lewat WhatsApp',
        'Halaman promo yang ringan di ponsel',
      ],
      stack: ['React', 'Tailwind CSS', 'WhatsApp API'],
      demo: '',
      repo: '',
      mockup: 'reservation',
      accent: 'blue',
      featured: false,
    },
  ],
  experience: [
    {
      role: 'Freelance Social Media & Digital Admin',
      org: 'Bulan Purnama',
      location: 'Malang / Remote',
      kind: 'Freelance',
      description:
        'Menjalankan kalender konten, admin akun, dan pelaporan sederhana untuk brand toko emas lokal. Fokusnya pesan yang konsisten dan respons cepat tanpa kehilangan detail operasional.',
      tags: ['Content Calendar', 'Instagram', 'TikTok', 'Reporting'],
    },
    {
      role: 'Freelance Social Media & Digital Admin',
      org: 'Cale Cafe',
      location: 'Malang / Remote',
      kind: 'Freelance',
      description:
        'Mengelola konten dan akun Cale Cafe: reels harian, copywriting promo, dan balasan komunitas untuk mendukung reservasi lokal.',
      tags: ['Reels', 'Copywriting', 'Community'],
    },
    {
      role: 'UI/UX Designer & Full-Stack Intern',
      org: 'PT Pyxis Ultimate Solution',
      location: 'Malang',
      kind: 'Internship',
      description:
        'Mengerjakan alur antarmuka dan potongan full-stack: dari wireframe dan komponen UI sampai integrasi API di sisi backend.',
      tags: ['UI/UX', 'React', 'Go Fiber', 'API Integration'],
    },
  ],
  education: {
    degree: 'Computer Science',
    school: 'BINUS University Malang',
    location: 'Malang, Indonesia',
    description:
      'Menempuh studi Computer Science sambil mengerjakan proyek nyata untuk klien: sistem ERP, layanan publik, mobile AI, dan web interaktif.',
    tags: ['Software Engineering', 'Computer Science'],
  },
}
