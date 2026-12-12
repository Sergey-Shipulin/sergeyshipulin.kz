export const sectionLinks = [
  { href: '#audience', label: 'Для кого' },
  { href: '#tracking', label: 'Метод' },
  { href: '#sim', label: 'Симулятор' },
  { href: '#quiz', label: 'Тест' },
  { href: '#calc', label: 'Калькулятор' },
  { href: '#pricing', label: 'Тарифы' },
  { href: '#reviews', label: 'Отзывы' }
]

// В шапке калькулятор не показываем — не помещается.
export const headerLinks = sectionLinks.filter(l => l.href !== '#calc')
