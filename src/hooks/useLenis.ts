import { createContext, useContext } from 'react'
import type Lenis from 'lenis'

export type LenisRef = { current: Lenis | null }

export const LenisContext = createContext<LenisRef>({ current: null })

export function useLenis() {
  return useContext(LenisContext)
}
