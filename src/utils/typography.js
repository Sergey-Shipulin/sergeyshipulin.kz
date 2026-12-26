const NBSP = '\u00a0'

// Неразрывные пробелы: внутри чисел, перед ₸ и после коротких слов.
const fix = s => s
  .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
  .replace(/(\d) (?=₸)/g, `$1${NBSP}`)
  .replace(/(^|[\s(«])([а-яё]{1,2}) (?=\S)/gi, `$1$2${NBSP}`)

// Проходит по всем строкам в данных страницы; ссылки не трогает.
export function typo(value) {
  if (typeof value === 'string') return /^(https?:|\/|#)/.test(value) ? value : fix(value)
  if (Array.isArray(value)) return value.map(typo)
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typo(v)]))
  return value
}
