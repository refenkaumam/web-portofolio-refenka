import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { portfolioData, type PortfolioData } from '../data/portfolio'

const DRAFT_KEY = 'portfolio-draft-v1'

const readDraft = (): PortfolioData => {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    if (raw) return { ...portfolioData, ...(JSON.parse(raw) as Partial<PortfolioData>) }
  } catch {
    // corrupt draft: fall through to the checked-in data
  }
  return portfolioData
}

type PortfolioContextValue = {
  data: PortfolioData
  saveDraft: (next: PortfolioData) => void
  resetDraft: () => void
}

const PortfolioContext = createContext<PortfolioContextValue>({
  data: portfolioData,
  saveDraft: () => {},
  resetDraft: () => {},
})

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(readDraft)

  const saveDraft = useCallback((next: PortfolioData) => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(next))
    setData(next)
  }, [])

  const resetDraft = useCallback(() => {
    localStorage.removeItem(DRAFT_KEY)
    setData(portfolioData)
  }, [])

  const value = useMemo(() => ({ data, saveDraft, resetDraft }), [data, saveDraft, resetDraft])

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export function usePortfolio() {
  return useContext(PortfolioContext)
}
