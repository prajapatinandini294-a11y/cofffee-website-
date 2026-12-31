import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import SceneCanvas from './SceneCanvas.jsx'
import WhyScene from '../three/WhyScene.jsx'
import { BRAND } from '../brand.js'

const reasons = [
  ['Premium Beans', 'Carefully sourced and roasted in small batches for full flavour.'],
  ['Inspiring Atmosphere', 'Warm light, soft seats and room to think, meet or unwind.'],
  ['Made Your Way', 'Pick your milk, strength and sweetness. We brew it your way.'],
  ['Expert Baristas', 'Trained hands that dial in every shot with care.'],
]

function Block({ i, className }) {
  const [title, text] = reasons[i]
  return (
    <div data-block={i} className={`relative pt-8 ${className}`}>
      <span className="absolute -top-6 left-0 font-serif text-8xl font-bold text-cream/[0.07] lg:text-9xl">{i + 1}</span>
      <h3 className="relative font-serif text-2xl">{title}</h3>
      <p className="relative mt-2 max-w-xs text-sm text-muted">{text}</p>
    </div>
  )
}

export default function Why() {
  const root = useRef(null)
  const progress = useRef(0.5)

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(root)
    const track = (self) => (progress.current = self.progress)

    // Desktop: section pin hota hai aur blocks ek-ek karke aate hain
    mm.add('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=250%', pin: true, scrub: 1, onUpdate: track },
      })
      // order 1,2,3,4 (DOM order nahi)
      ;[0, 1, 2, 3].forEach((i) => tl.from(`[data-block="${i}"]`, { opacity: 0, y: 50, duration: 1 }))
      tl.to({}, { duration: 0.8 })
    })

    // Mobile / chhoti screen: pin nahi, simple fade
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference), (max-height: 639px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: track } })
      gsap.utils.toArray('[data-block]').forEach((el) =>
        gsap.from(el, { opacity: 0, y: 40, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }),
      )
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={root} id="about" className="flex min-h-screen flex-col justify-center px-5 py-24 lg:pb-8">
      <h2 className="text-center font-serif text-4xl uppercase md:text-5xl">Why {BRAND}</h2>
      <div className="mx-auto mt-10 grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_1.3fr_1fr]">
        <div className="order-2 grid gap-12 md:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-24">
          <Block i={0} /><Block i={1} />
        </div>
        <div className="order-1 flex flex-col items-center lg:order-2">
          <div className="h-[380px] w-full lg:h-[60vh]">
            <SceneCanvas z={8}><WhyScene progress={progress} /></SceneCanvas>
          </div>
          <a href="#menu" className="btn-sage mt-4">Order Now</a>
        </div>
        <div className="order-3 grid gap-12 md:grid-cols-2 lg:grid-cols-1 lg:gap-24">
          <Block i={2} /><Block i={3} />
        </div>
      </div>
    </section>
  )
}