// Cards ke liye halka SVG cup (3 extra WebGL canvas se bachne ke liye)
export default function CupArt({ color, id }) {
  return (
    <svg viewBox="0 0 160 200" className="h-full w-auto drop-shadow-[0_22px_18px_rgba(0,0,0,0.5)]" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.4" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path d="M32 46h96l-14 142q-34 12-68 0z" fill={color} />
      <path d="M32 46h96l-14 142q-34 12-68 0z" fill={`url(#${id})`} />
      <path d="M38 92q42 9 84 0l-6 56q-36 10-72 0z" fill="#a77c4f" />
      <path d="M38 92q42 9 84 0l-6 56q-36 10-72 0z" fill={`url(#${id})`} />
      <circle cx="80" cy="124" r="13" fill="#2a180d" />
      <path d="M80 114q-9 10 0 20" stroke="#a77c4f" strokeWidth="2.5" fill="none" />
      <rect x="24" y="34" width="112" height="16" rx="6" fill="#241812" />
      <path d="M36 34l6-18q38-9 76 0l6 18z" fill="#35241b" />
    </svg>
  )
}