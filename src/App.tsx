import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import Navbar from './components/ui/Navbar'
import Hero from './components/ui/Hero'
import About from './components/ui/About'
import Skills from './components/ui/Skills'
import Projects from './components/ui/Projects'
import Experience from './components/ui/Experience'
import Contact from './components/ui/Contact'
import Footer from './components/ui/Footer'
import Background from './components/ui/Background'
import MotionProvider from './components/motion/MotionProvider'
import PageTransition from './components/motion/PageTransition'
import ScrollProgress from './components/motion/ScrollProgress'
import { PortfolioProvider } from './context/PortfolioContext'
import { LenisContext } from './hooks/useLenis'
import { SectionNavigationProvider } from './hooks/useSectionNavigation'
import { useDevicePerformance } from './hooks/useDevicePerformance'
import { useIdleAutoScroll } from './hooks/useIdleAutoScroll'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  const { reducedMotion } = useDevicePerformance()
  const smoothRef = useRef<Lenis | null>(null)
  const [path, setPath] = useState(() => window.location.pathname)
  const isAdmin = path.startsWith('/admin')
  useIdleAutoScroll({ idleMs: 60000, speedPxPerSec: 45, enabled: !isAdmin })

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (reducedMotion || isAdmin) {
      const lenis = smoothRef.current
      smoothRef.current = null
      lenis?.destroy()
      return
    }
    const smooth = new Lenis({ lerp: 0.1, syncTouch: false })
    smoothRef.current = smooth
    let frame = 0
    const raf = (time: number) => {
      smooth.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      smoothRef.current = null
      smooth.destroy()
    }
  }, [reducedMotion, isAdmin])

  return (
    <PortfolioProvider>
      <MotionProvider>
        {isAdmin ? (
          <AdminDashboard />
        ) : (
          <LenisContext.Provider value={smoothRef}>
            <SectionNavigationProvider>
              <PageTransition />
              <ScrollProgress />
              <Background />
              <Navbar />

              <main className="relative z-10">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Experience />
                <Contact />
              </main>

              <Footer />
            </SectionNavigationProvider>
          </LenisContext.Provider>
        )}
      </MotionProvider>
    </PortfolioProvider>
  )
}
