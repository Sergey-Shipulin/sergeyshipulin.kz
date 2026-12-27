// Стаж в IT считается сам: первая работа — февраль 2021 года,
// поэтому каждый год 1 февраля число увеличивается на единицу.
const CAREER_START = { year: 2021, month: 2 }

export function experienceYears(now = new Date()) {
  const years = now.getFullYear() - CAREER_START.year
  return now.getMonth() + 1 < CAREER_START.month ? years - 1 : years
}

const plural = n => {
  if (n % 100 >= 11 && n % 100 <= 14) return 'лет'
  if (n % 10 === 1) return 'год'
  return n % 10 >= 2 && n % 10 <= 4 ? 'года' : 'лет'
}

// Готовая подпись для страниц: «5+ лет»
export function experienceLabel(now) {
  const years = experienceYears(now)
  return `${years}+\u00a0${plural(years)}`
}
