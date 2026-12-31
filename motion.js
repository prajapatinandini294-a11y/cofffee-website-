export const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isMobile = () => window.matchMedia('(max-width: 767px)').matches