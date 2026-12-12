// Отрисовка «трубы» симулятора на canvas. Получает массив этапов { name, cap }
// и каждый кадр плавно подтягивает картинку к текущим значениям cap.

export const MIN = 20
export const MAX = 200

const PAD = 16

export function createSimulatorCanvas({ canvas, stages, onOutput }) {
  const ctx = canvas.getContext('2d')
  const box = canvas.parentElement
  const shown = stages.map(s => s.cap)
  const particles = Array.from({ length: 90 }, () => ({ x: PAD + Math.random() * 2000, r: Math.random() - 0.5, s: 0.75 + Math.random() * 0.5 }))
  let shownOut = Math.min(...shown)
  let W = 0
  let H = 0
  let raf = 0
  let last = 0

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    W = box.clientWidth
    H = box.clientHeight
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  const segment = () => (W - PAD * 2) / stages.length
  const heightOf = cap => 14 + (cap - MIN) / (MAX - MIN) * (H - 90)
  const smooth = t => t * t * (3 - 2 * t)

  // высота трубы в точке x, с плавным переходом между этапами
  function heightAt(x) {
    const sw = segment()
    const n = stages.length
    const blend = Math.min(26, sw * 0.2)
    const i = Math.max(0, Math.min(n - 1, Math.floor((x - PAD) / sw)))
    const h = heightOf(shown[i])
    const left = PAD + i * sw
    const right = left + sw
    if (i < n - 1 && x > right - blend) return h + (heightOf(shown[i + 1]) - h) * smooth((x - (right - blend)) / (2 * blend))
    if (i > 0 && x < left + blend) {
      const prev = heightOf(shown[i - 1])
      return prev + (h - prev) * smooth((x - (left - blend)) / (2 * blend))
    }
    return h
  }

  function dot(x, y, color) {
    ctx.beginPath()
    ctx.arc(x, y, 2.6, 0, 7)
    ctx.fillStyle = color
    ctx.fill()
  }

  function drawPipe(neck, mid, sw) {
    const top = []
    const bottom = []
    for (let x = PAD; x <= W - PAD; x += 3) {
      const h = heightAt(x)
      top.push([x, mid - h / 2])
      bottom.unshift([x, mid + h / 2])
    }
    const pipe = new Path2D()
    top.concat(bottom).forEach(([x, y], i) => (i ? pipe.lineTo(x, y) : pipe.moveTo(x, y)))
    pipe.closePath()

    const fill = ctx.createLinearGradient(0, 0, W, 0)
    fill.addColorStop(0, 'rgba(191,0,255,.18)')
    fill.addColorStop(1, 'rgba(120,40,255,.12)')
    ctx.fillStyle = fill
    ctx.fill(pipe)

    // подсветка узкого места
    ctx.save()
    ctx.clip(pipe)
    const x = PAD + neck * sw
    const glow = ctx.createLinearGradient(x, 0, x + sw, 0)
    glow.addColorStop(0, 'rgba(255,162,77,0)')
    glow.addColorStop(0.2, 'rgba(255,162,77,.22)')
    glow.addColorStop(0.8, 'rgba(255,162,77,.22)')
    glow.addColorStop(1, 'rgba(255,162,77,0)')
    ctx.fillStyle = glow
    ctx.fillRect(x, 0, sw, H)
    ctx.restore()

    ctx.strokeStyle = 'rgba(224,140,255,.55)'
    ctx.lineWidth = 1.5
    ctx.stroke(pipe)
  }

  function drawLabels(neck, sw) {
    ctx.font = `700 ${W < 520 ? 10 : 12}px Manrope, system-ui, sans-serif`
    ctx.textAlign = 'center'
    stages.forEach((s, i) => {
      const left = PAD + i * sw
      if (i > 0) {
        ctx.strokeStyle = 'rgba(255,255,255,.06)'
        ctx.setLineDash([3, 5])
        ctx.beginPath()
        ctx.moveTo(left, 30)
        ctx.lineTo(left, H - 10)
        ctx.stroke()
        ctx.setLineDash([])
      }
      ctx.fillStyle = i === neck ? '#ffb86b' : 'rgba(162,159,171,.8)'
      let label = s.name.toUpperCase()
      while (ctx.measureText(label).width > sw - 8 && label.length > 4) label = label.slice(0, -2) + '.'
      ctx.fillText(label, left + sw / 2, 26)
    })
  }

  // очередь, которая копится перед узким местом
  function drawQueue(neck, out, mid, sw, t) {
    const excess = Math.max(...stages.slice(0, neck + 1).map(s => s.cap)) - out
    if (neck === 0 || excess <= 0) return
    const count = Math.min(48, Math.round(excess / 3))
    const x = PAD + neck * sw
    const gap = Math.min(7, heightAt(x - 14) / 7)
    for (let j = 0; j < count; j++) {
      dot(x - 12 - Math.floor(j / 6) * 7 + Math.sin(t / 300 + j), mid + (j % 6 - 2.5) * gap, 'rgba(255,170,90,.9)')
    }
  }

  function drawParticles(out, mid, dt) {
    const active = Math.max(6, Math.min(particles.length, Math.round(out / 2.3)))
    const speed = 50 + out * 1.1
    ctx.shadowColor = 'rgba(212,59,255,.9)'
    ctx.shadowBlur = 8
    particles.slice(0, active).forEach(p => {
      p.x += speed * p.s * dt
      if (p.x > W - PAD) {
        p.x = PAD + Math.random() * 20
        p.r = Math.random() - 0.5
      }
      dot(p.x, mid + p.r * (heightAt(p.x) - 8), '#f0c6ff')
    })
    ctx.shadowBlur = 0
  }

  function draw(t) {
    const dt = Math.max(0, Math.min(50, t - last)) / 1000
    last = t
    const caps = stages.map(s => s.cap)
    const out = Math.min(...caps)
    const neck = caps.indexOf(out)
    caps.forEach((cap, i) => { shown[i] += (cap - shown[i]) * Math.min(1, dt * 8) })
    shownOut += (out - shownOut) * Math.min(1, dt * 6)
    onOutput(Math.round(shownOut))

    const mid = H / 2 + 12
    const sw = segment()
    ctx.clearRect(0, 0, W, H)
    drawPipe(neck, mid, sw)
    drawLabels(neck, sw)
    drawQueue(neck, out, mid, sw, t)
    drawParticles(out, mid, dt)
    raf = requestAnimationFrame(draw)
  }

  // рисуем, только пока симулятор на экране
  const observer = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf)
    if (!e.isIntersecting) return
    last = performance.now()
    raf = requestAnimationFrame(draw)
  })

  resize()
  window.addEventListener('resize', resize)
  observer.observe(box)

  return function destroy() {
    cancelAnimationFrame(raf)
    observer.disconnect()
    window.removeEventListener('resize', resize)
  }
}
