export const TOOLS_PATH = '/tools/'

const links = [
  { href: '#audience', label: 'Для кого' },
  { href: '#tracking', label: 'Метод' },
  { href: '#sim', label: 'Симулятор' },
  { href: '#quiz', label: 'Тест' },
  { href: '#calc', label: 'Калькулятор' },
  { href: TOOLS_PATH, label: 'Инструменты' },
  { href: '#pricing', label: 'Тарифы' },
  { href: '#reviews', label: 'Отзывы' }
]

// Секции есть только на главной, поэтому с других страниц ссылка ведёт на /#секция.
export const sectionLinks = home => links.map(l => home || !l.href.startsWith('#') ? l : { ...l, href: '/' + l.href })

// В шапке калькулятор не показываем — не помещается.
export const headerLinks = home => sectionLinks(home).filter(l => !l.href.endsWith('#calc'))
