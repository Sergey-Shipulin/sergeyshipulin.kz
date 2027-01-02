export const TOOLS_PATH = '/tools/'
export const ABOUT_PATH = '/about/'
export const BLOG_URL = 'https://blog.sergeyshipulin.kz/'

// PDF на Google Диске, показываются в подвале
const drive = id => `https://drive.google.com/file/d/${id}/view?usp=sharing`
export const documents = [
  { href: drive('1Km74Q_fPXgDAxn5OpQbzWyuH-7x1_0kB'), label: 'Презентация' },
  { href: drive('1x0USbFx2Fn2M7MbMW3RN7Z9vro9rHGYp'), label: 'CV' },
  { href: drive('1he_8rWMmOvS3RxkXMr-UNBtLtHp760I_'), label: 'Коммерческое предложение' },
  { href: drive('1fkggsApVy3jXGj5x4CCxKCsaqfsuvHvr'), label: 'Брендбук' }
]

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
