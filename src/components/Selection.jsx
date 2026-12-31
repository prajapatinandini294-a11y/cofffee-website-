import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import CupArt from './CupArt.jsx'
import { reducedMotion } from '../motion.js'

// Ratings placeholder hain: asli data aane par badlein
const coffees = [
  { name: 'Cappuccino', price: '4.50', rating: '4.8', color: '#BFA65A', text: 'Bold espresso under a thick cap of velvety milk foam.' },
  { name: 'Latte', price: '5.00', rating: '4.9', color: '#8fbfa6', text: 'Silky steamed milk poured gently over a smooth shot.' },
  { name: 'Mocha', price: '5.00', rating: '4.7', color: '#3b3a3a', text: 'Dark chocolate, espresso and milk in one rich cup.' },
]

export default function Selection() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('[data-heading]', { xPercent: 8 }, {
        xPercent: -45, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      gsap.from('[data-card]', {
        y: 90, opacity: 0, duration: 1.3, stagger: 0.18, ease: 'power3.out',
        scrollTrigger: { trigger: '[data-grid]', start: 'top 80%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="menu" className="relative overflow-hidden py-24 md:py-32">
      <h2 data-heading className="w-max whitespace-nowrap font-serif text-[16vw] font-bold leading-none text-gold/20 motion-reduce:w-full motion-reduce:whitespace-normal motion-reduce:text-center motion-reduce:text-6xl md:text-[10vw]">
        OUR COFFEE SELECTION
      </h2>
      <div data-grid className="mx-auto mt-28 grid max-w-6xl gap-x-6 gap-y-28 px-5 md:grid-cols-3">
        {coffees.map((c, i) => (
          <div key={c.name} data-card>
            <article className="glass group relative flex h-full flex-col rounded-3xl px-6 pb-6 pt-32">
              <div className="absolute -top-20 left-1/2 h-48 -translate-x-1/2 transition duration-700 ease-out group-hover:-translate-y-4 group-hover:-rotate-3">
                <CupArt color={c.color} id={`cup${i}`} />
              </div>
              <span className="absolute right-4 top-4 rounded-full border border-cream/10 bg-black/30 px-3 py-1 text-xs font-bold text-gold">★ {c.rating}</span>
              <h3 className="font-serif text-2xl">{c.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{c.text}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xl font-extrabold">${c.price}</span>
                <button aria-label={`Add ${c.name} to cart`} className="btn-cream h-11 w-11 !p-0 text-2xl">+</button>
              </div>
            </article>
          </div>
        ))}
      </div>
      <div className="mt-14 text-center">
        <a href="#menu" className="btn-line">Explore our full menu</a>
      </div>
    </section>
  )
}