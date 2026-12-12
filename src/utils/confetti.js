import { reduceMotion } from './env'

const COLORS = ['#d43bff', '#9b1aff', '#f3c8ff', '#ffffff', '#6ee7a8', '#ffb86b']
const DURATION = 2200

// Салют из центра переданного элемента.
export function confetti(originEl) {
  if (reduceMotion) return
  const canvas = document.createElement('canvas')
  canvas.className = 'confetti'
  document.body.appendChild(canvas)
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  canvas.width = window.innerWidth * dpr
  canvas.height = window.innerHeight * dpr
  const ctx = canvas.getContext('2d')
  ctx.scale(dpr, dpr)

  const r = originEl.getBoundingClientRect()
  const ox = r.left + r.width / 2
  const oy = r.top + r.height / 2
  const pieces = Array.from({ length: 140 }, () => {
    const a = Math.random() * Math.PI * 2
    const v = 4 + Math.random() * 9
    return {
      x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 6,
      s: 4 + Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      c: COLORS[Math.floor(Math.random() * COLORS.length)]
    }
  })

  const t0 = performance.now()
  const frame = t => {
    const elapsed = t - t0
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
    pieces.forEach(p => {
      p.vy += 0.32; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr
      ctx.save()
      ctx.globalAlpha = Math.max(0, 1 - elapsed / DURATION)
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot)
      ctx.fillStyle = p.c
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2)
      ctx.restore()
    })
    if (elapsed < DURATION) requestAnimationFrame(frame)
    else canvas.remove()
  }
  frame(t0)
}
