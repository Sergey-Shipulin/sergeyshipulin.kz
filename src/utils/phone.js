export const digits = value => value.replace(/\D/g, '')

// Полный номер Казахстана или России: 11 цифр, код начинается с 3, 4, 6, 7, 8 или 9
export const isPhone = value => /^7[346789]\d{9}$/.test(digits(value))

// Приводит ввод к виду +7 (707) 663 45 40
export function formatPhone(value) {
  let d = digits(value)
  if (d.startsWith('8')) d = '7' + d.slice(1)
  if (d && !d.startsWith('7')) d = '7' + d
  // «707…» без +7: кодов на 0, 1 и 2 после +7 не бывает, значит, пропущен код страны
  if (/^7[012]/.test(d)) d = '7' + d
  d = d.slice(0, 11)
  let out = d ? '+7' : ''
  if (d.length > 1) out += ' (' + d.slice(1, 4)
  if (d.length >= 4) out += ')'
  if (d.length > 4) out += ' ' + d.slice(4, 7)
  if (d.length > 7) out += ' ' + d.slice(7, 9)
  if (d.length > 9) out += ' ' + d.slice(9, 11)
  return out
}
