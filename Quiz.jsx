import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { BRAND } from '../brand.js'
import { reducedMotion } from '../motion.js'

const Bean = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx="17" ry="23" fill="#4a2612" stroke="#2a1409" strokeWidth="2" />
    <ellipse cx="-5" cy="-7" rx="5" ry="9" fill="#8a5330" opacity="0.5" />
    <path d="M1 -20C-9 -6 10 6 -1 20" stroke="#1c0d05" strokeWidth="3.5" fill="none" strokeLinecap="round" />
  </g>
)

// Chammach par beans ka dher (fixed positions)
const pile = Array.from({ length: 46 }, (_, i) => {
  const a = i * 2.4
  const d = Math.sqrt(i / 46)
  return { x: 150 + Math.cos(a) * d * 95, y: 128 + Math.sin(a) * d * 58 - (1 - d) * 22, r: (i * 67) % 180 }
}).sort((a, b) => a.y - b.y)

const loose = [[12, 18], [42, 6], [70, 30], [88, 12], [58, 55], [92, 62], [30, 34]]

export default function Quiz() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (reducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('[data-loose]', {
        x: (i) => 220 + i * 45,
        y: (i) => -260 - (i % 3) * 70,
        rotate: (i) => 280 + i * 40,
        opacity: 0,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'center 55%', scrub: 1.2 },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="offers" className="overflow-hidden px-5 pt-24">
      <div className="relative mx-auto max-w-6xl">
        <div className="glass rounded-[2rem] px-6 pb-56 pt-10 md:px-12 md:py-16">
          <h2 className="max-w-md font-serif text-3xl md:text-5xl">Find the coffee that suits you best</h2>
          <button className="btn-sage mt-8">Take the quiz</button>
        </div>
        <svg viewBox="0 0 420 260" aria-hidden="true" className="pointer-events-none absolute -bottom-8 -right-8 w-[95%] max-w-md md:-right-4 md:top-1/2 md:bottom-auto md:w-[46%] md:max-w-none md:-translate-y-1/2">
          <g transform="rotate(-10 210 130)">
            <rect x="230" y="128" width="220" height="30" rx="15" fill="#8b5a32" />
            <rect x="240" y="133" width="200" height="6" rx="3" fill="#b98550" opacity="0.6" />
            <ellipse cx="150" cy="145" rx="128" ry="86" fill="#8b5a32" />
            <ellipse cx="150" cy="138" rx="113" ry="72" fill="#5d3a20" />
            {pile.map((b, i) => <Bean key={i} {...b} />)}
          </g>
        </svg>
        {loose.map(([left, top], i) => (
          <div key={i} data-loose className="pointer-events-none absolute" style={{ left: `${left * 0.55 + 42}%`, top: `${top * 0.6 - 8}%` }}>
            <svg width="34" height="44" viewBox="-20 -26 40 52" aria-hidden="true"><Bean x={0} y={0} r={i * 47} /></svg>
          </div>
        ))}
      </div>
      <footer id="reviews" className="mx-auto mt-24 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-cream/10 py-8 text-xs text-muted">
        <span>© {new Date().getFullYear()} {BRAND}</span>
        <nav className="flex gap-5">
          {['Privacy', 'Terms', 'Contact', 'Instagram'].map((l) => (
            <a key={l} href="#" className="hover:text-cream">{l}</a>
          ))}
        </nav>
      </footer>
    </section>
  )
}