import { finePointer, isBrowser, reduceMotion } from './utils/env'

const pointerEffects = finePointer && !reduceMotion

// Появление при прокрутке. В updated класс возвращаем: Vue затирает его,
// когда у элемента меняется динамический :class.
const shown = new WeakSet()
const revealObserver = isBrowser && new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return
  shown.add(e.target)
  e.target.classList.add('in')
  revealObserver.unobserve(e.target)
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

export const reveal = {
  getSSRProps: () => ({ class: 'reveal' }),
  beforeMount(el) { el.classList.add('reveal') },
  mounted(el) { revealObserver.observe(el) },
  updated(el) {
    el.classList.add('reveal')
    if (shown.has(el)) el.classList.add('in')
  },
  unmounted(el) { revealObserver.unobserve(el) }
}

// Подсветка карточки под курсором.
export const spot = {
  mounted(el) {
    if (!pointerEffects) return
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', (e.clientX - r.left) + 'px')
      el.style.setProperty('--my', (e.clientY - r.top) + 'px')
    })
  }
}

// 3D-наклон карточки (только на широких экранах).
export const tiltable = {
  mounted(el) {
    if (!pointerEffects) return
    el.addEventListener('pointermove', e => {
      if (window.innerWidth <= 960) return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      el.style.transition = 'transform .1s linear'
      el.style.transform = `rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`
    })
    el.addEventListener('pointerleave', () => {
      el.style.transition = ''
      el.style.transform = ''
    })
  }
}

// Кнопка, которая тянется за курсором.
export const magnetic = {
  mounted(el) {
    if (!pointerEffects) return
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect()
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`
    })
    el.addEventListener('pointerleave', () => { el.style.transform = '' })
  }
}

// Счётчик от нуля: v-count-up="{ to: 500, suffix: '+' }"
export const countUp = {
  mounted(el, { value: { to, suffix = '' } }) {
    el.textContent = 0 + suffix
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const duration = reduceMotion ? 0 : 1600
      const t0 = performance.now()
      const tick = t => {
        const p = duration ? Math.min(1, (t - t0) / duration) : 1
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix
        if (p < 1) requestAnimationFrame(tick)
      }
      tick(t0)
    }, { threshold: 0.6 })
    observer.observe(el)
  }
}
