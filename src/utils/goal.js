import { METRIKA_ID } from '../config'

// Цель Яндекс.Метрики. Без счётчика (разработка, блокировщик рекламы) ничего не делает.
// Имя, телефон, почту и текст вопроса сюда не передаём.
export function goal(name, params) {
  try {
    window.ym && window.ym(METRIKA_ID, 'reachGoal', name, params)
  } catch (e) {
    // аналитика не должна ломать сайт
  }
}

const PLACES = [['.header', 'header'], ['.mobile-menu', 'menu'], ['.sticky-cta', 'sticky'], ['.chat', 'chat'], ['.form', 'form'], ['.contact', 'contact']]
const placeOf = el => (PLACES.find(([selector]) => el.closest(selector)) || [null, 'page'])[1]

// Телефон и WhatsApp стоят в разных местах сайта, поэтому нажатия ловим одним обработчиком.
export function trackContacts() {
  document.addEventListener('click', e => {
    const link = e.target.closest && e.target.closest('a[href]')
    if (!link) return
    if (link.protocol === 'tel:') goal('click_phone', { place: placeOf(link) })
    else if (link.hostname === 'wa.me') goal('click_whatsapp', { place: placeOf(link) })
  })
}
