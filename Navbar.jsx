import { useEffect, useState } from 'react'
import { BRAND } from '../brand.js'

const links = [
  ['Home', 'home'], ['Menu', 'menu'], ['About', 'about'],
  ['Reviews', 'reviews'], ['Offers', 'offers'],
]

const Icon = ({ d, label }) => (
  <button aria-label={label} className="rounded-full p-2 transition hover:bg-cream/10">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </button>
)

export default function Navbar() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      let current = 'home'
      for (const [, id] of links) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.5) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const menu = links.map(([label, id]) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={active === id ? 'true' : undefined}
      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition duration-500 sm:px-4 sm:text-sm ${active === id ? 'bg-latte text-espresso' : 'text-cream/75 hover:text-cream'}`}
    >
      {label}
    </a>
  ))

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-espresso/60 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-8">
        <a href="#home" className="text-sm font-extrabold uppercase tracking-[0.4em]">{BRAND}</a>
        <nav className="glass hidden gap-1 rounded-full p-1 lg:flex">{menu}</nav>
        <div className="flex items-center gap-1">
          <Icon label="Account" d="M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
          <Icon label="Cart" d="M6 7h13l-1.5 9h-10L6 4H3M9 20h.01M17 20h.01" />
          <a href="#menu" className="btn-cream ml-2 !px-4 !py-2">Order Now</a>
        </div>
      </div>
      <nav className="flex justify-center gap-1 overflow-x-auto px-2 pb-2 lg:hidden">{menu}</nav>
    </header>
  )
}