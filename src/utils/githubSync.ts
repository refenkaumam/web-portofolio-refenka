import { type PortfolioData } from '../data/portfolio'
import source from '../data/portfolio.ts?raw'

export type GithubConfig = { token: string; owner: string; repo: string }

const API = 'https://api.github.com'
const FILE_PATH = 'src/data/portfolio.ts'
const DATA_MARKER = 'export const portfolioData'

const toBase64 = (text: string) => {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary)
}

async function request<T>(url: string, config: GithubConfig, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${config.token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
    },
  })
  if (!response.ok) {
    const detail = (await response.json().catch(() => null)) as { message?: string } | null
    throw new Error(detail?.message ?? `GitHub API ${response.status}`)
  }
  return response.json() as Promise<T>
}

// Rebuilds portfolio.ts: the type block from the bundled source plus the current data.
export function serializePortfolio(data: PortfolioData) {
  const head = source.slice(0, source.indexOf(DATA_MARKER))
  return `${head}${DATA_MARKER}: PortfolioData = ${JSON.stringify(data, null, 2)}\n`
}

// Updates src/data/portfolio.ts on main; Vercel redeploys on the commit.
export async function publishPortfolioFile(
  config: GithubConfig,
  content: string,
  message = 'chore: update portfolio content',
) {
  const url = `${API}/repos/${config.owner}/${config.repo}/contents/${FILE_PATH}`
  const existing = await request<{ sha: string }>(`${url}?ref=main`, config)
  return request<{ commit: { html_url: string } }>(url, config, {
    method: 'PUT',
    body: JSON.stringify({
      message,
      content: toBase64(content),
      sha: existing.sha,
      branch: 'main',
    }),
  })
}

export function loadGithubConfig(): GithubConfig {
  return {
    token: localStorage.getItem('github-token') ?? '',
    owner: localStorage.getItem('github-owner') ?? '',
    repo: localStorage.getItem('github-repo') ?? '',
  }
}

export function saveGithubConfig(config: GithubConfig) {
  localStorage.setItem('github-token', config.token)
  localStorage.setItem('github-owner', config.owner)
  localStorage.setItem('github-repo', config.repo)
}
