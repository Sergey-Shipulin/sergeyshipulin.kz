// Стаж в IT считается сам: работаю с 2021 года,
// поэтому каждый год 1 января число увеличивается на единицу.
const CAREER_START_YEAR = 2021

export const experienceYears = (now = new Date()) => now.getFullYear() - CAREER_START_YEAR

const plural = n => {
  if (n % 100 >= 11 && n % 100 <= 14) return 'лет'
  if (n % 10 === 1) return 'год'
  return n % 10 >= 2 && n % 10 <= 4 ? 'года' : 'лет'
}

// Готовая подпись для страниц: «6 лет»
export function experienceLabel(now) {
  const years = experienceYears(now)
  return `${years}\u00a0${plural(years)}`
}
