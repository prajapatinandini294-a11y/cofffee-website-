import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SceneCanvas from './SceneCanvas.jsx'
import HeroScene from '../three/HeroScene.jsx'
import { reducedMotion } from '../motion.js'

export default function Hero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-in]', { y: 40, opacity: 0, duration: 1.4, stagger: 0.14, ease: 'expo.out', delay: 0.2 })
      gsap.to('[data-copy]', {
        yPercent: -18, opacity: 0.2, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="home" className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-4 px-5 pb-10 pt-32 md:grid-cols-2 md:px-8 md:pt-24">
      <div data-copy className="relative z-10">
        <span data-in className="glass inline-block rounded-full px-4 py-1.5 text-xs font-semibold text-gold">
          Small-batch coffee roasters
        </span>
        <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.08] tracking-tight sm:text-6xl xl:text-7xl">
          <span data-in className="block">Taste the</span>
          <span data-in className="block"><em className="not-italic text-gold">Richer</em> Side of</span>
          <span data-in className="block">Every Cup</span>
        </h1>
        <p data-in className="mt-6 max-w-md text-muted">
          Beans roasted in small batches and brewed to order, so every cup tastes deep, smooth and fresh.
        </p>
        <div data-in className="mt-8">
          <a href="#menu" className="btn-sage">Explore Coffee</a>
        </div>
      </div>
      <div className="h-[52svh] md:h-[82svh]">
        <SceneCanvas z={9.5}><HeroScene /></SceneCanvas>
      </div>
    </section>
  )
}