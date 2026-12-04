import Lenis from 'lenis'
import { useEffect } from 'react'
import { Contact, Footer, Hero, Marquee, Nav, Process, Services, Stats, Work } from './components/Sections'
import { CursorGlow } from './components/ui'

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ anchors: { offset: -64 }, lerp: 0.1 })
    let id = 0
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    return () => { cancelAnimationFrame(id); lenis.destroy() }
  }, [])

  return (
    <>
      <CursorGlow />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Services />
        <Work />
        <Stats />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
