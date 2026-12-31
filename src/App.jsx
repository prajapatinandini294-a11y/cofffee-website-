import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Selection from './components/Selection.jsx'
import Why from './components/Why.jsx'
import Quiz from './components/Quiz.jsx'
import { reducedMotion } from './motion.js'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    if (reducedMotion()) return

    const lenis = new Lenis({ duration: 1.3, anchors: true })
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Selection />
        <Why />
        <Quiz />
      </main>
    </>
  )
}