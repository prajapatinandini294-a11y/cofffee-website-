import * as THREE from 'three'

export function makeTexture({ base, speckle, ridges, logo, logoColor = '#EFE6D2' }) {
  const c = document.createElement('canvas')
  c.width = 2048
  c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = base
  g.fillRect(0, 0, c.width, c.height)

  if (ridges) {
    for (let x = 0; x < c.width; x += 16) {
      g.fillStyle = 'rgba(0,0,0,0.18)'
      g.fillRect(x, 0, 6, c.height)
      g.fillStyle = 'rgba(255,240,210,0.08)'
      g.fillRect(x + 6, 0, 3, c.height)
    }
  }
  if (speckle) {
    g.fillStyle = speckle
    for (let i = 0; i < 2600; i++) {
      g.beginPath()
      g.arc(Math.random() * c.width, Math.random() * c.height, Math.random() * 2.6 + 0.4, 0, Math.PI * 2)
      g.fill()
    }
  }
  if (logo) {
    g.fillStyle = logoColor
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.font = '700 110px "Playfair Display", Georgia, serif'
    g.fillText(logo.toUpperCase(), c.width / 2, c.height / 2 - 20, 560)
    g.font = '600 34px Manrope, sans-serif'
    g.fillText('COFFEE ROASTERS', c.width / 2, c.height / 2 + 80)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}