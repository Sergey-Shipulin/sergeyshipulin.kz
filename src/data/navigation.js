export const TOOLS_PATH = '/tools/'
export const ABOUT_PATH = '/about/'
export const BLOG_URL = 'https://blog.sergeyshipulin.kz/'
export const BRANDBOOK_URL = 'https://drive.google.com/file/d/1fkggsApVy3jXGj5x4CCxKCsaqfsuvHvr/view?usp=sharing'

const links = [
  { href: '#audience', label: 'Для кого' },
  { href: '#tracking', label: 'Метод' },
  { href: '#sim', label: 'Симулятор' },
  { href: '#quiz', label: 'Тест' },
  { href: '#calc', label: 'Калькулятор' },
  { href: TOOLS_PATH, label: 'Инструменты' },
  { href: '#pricing', label: 'Тарифы' },
  { href: '#reviews', label: 'Отзывы' },
  { href: ABOUT_PATH, label: 'Обо мне' },
  { href: BLOG_URL, label: 'Блог' }
]

// Секции есть только на главной, поэтому с других страниц ссылка ведёт на /#секция.
export const sectionLinks = home => links.map(l => home || !l.href.startsWith('#') ? l : { ...l, href: '/' + l.href })

// В шапке симулятор и калькулятор не показываем — не помещаются.
export const headerLinks = home => sectionLinks(home).filter(l => !/#(sim|calc)$/.test(l.href))
