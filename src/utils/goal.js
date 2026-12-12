import { METRIKA_ID } from '../config'

// Цель Яндекс.Метрики. Без счётчика (например, при разработке) ничего не делает.
export function goal(name, params) {
  try {
    window.ym && window.ym(METRIKA_ID, 'reachGoal', name, params)
  } catch (e) {
    // аналитика не должна ломать сайт
  }
}
