import { typo } from '../../utils/typography'
import { ABOUT_PATH } from '../navigation'

// Страницы раздела «Обо мне»: адреса и тексты для поисковиков.
export const about = {
  path: ABOUT_PATH,
  name: 'Обо мне',
  metaTitle: 'Обо мне: путь от разработчика до бизнес-трекера — Сергей Шипулин',
  description: 'Сергей Шипулин — бизнес-трекер, в прошлом разработчик, технический директор и основатель digital-агентства. Опыт, навыки, образование, мероприятия и публикации в СМИ.'
}
export const projectsPage = {
  path: ABOUT_PATH + 'projects/',
  name: 'Проекты',
  metaTitle: '22 проекта: порталы, LMS, финтех и ERP — Сергей Шипулин',
  description: 'Проекты Сергея Шипулина для бизнеса и госсектора: Alem ERP, LMS Astana Hub, «Атамекен», Zhetysu Invest, Banks Market и другие. Цель, работа и результат по каждому.'
}
export const documentsPage = {
  path: ABOUT_PATH + 'documents/',
  name: 'Документы',
  metaTitle: 'Рекомендации, сертификаты и благодарности — Сергей Шипулин',
  description: 'Рекомендательные письма руководителей, сертификаты и благодарственные письма Сергея Шипулина. Каждый документ можно открыть целиком.'
}

export const pages = [about, projectsPage, documentsPage]
export const findPage = path => pages.find(p => p.path === path.replace(/\/?$/, '/')) || about

export const steps = typo([
  { years: '2021 – 2022', title: 'Разработчик', text: 'Интернет-магазины, LMS для «Атамекен» и Astana Hub, модуль сайта кандидата в президенты.' },
  { years: '2022 – 2024', title: 'Технический директор и основатель', text: 'Построил технический отдел с нуля в Ozimiz, основал digital-агентство Seniora Web.' },
  { years: '2023 – 2025', title: 'Руководитель разработки', text: 'Команда из 5 человек в NetDev: порталы и дашборды для бизнеса и госсектора.' },
  { years: 'С 2025', title: 'Бизнес-трекер', text: 'Помогаю предпринимателям выбрать одну цель, найти ограничение и проверить гипотезы спринтами.', hot: true },
  { years: 'С 2025', title: 'Региональный менеджер Astana Hub', text: 'Развиваю стартап-экосистему Алматинской области: хакатоны, питч-сессии, обучение.' }
])

export const jobs = typo([
  { dates: 'Сентябрь 2025 – сейчас', now: true, role: 'Региональный менеджер', company: 'АКФ «Astana Hub»', text: 'Обучил более 100 участников IT-сообщества региона. В августе – сентябре 2026 исполнял обязанности руководителя.' },
  { dates: 'Апрель – октябрь 2025', role: 'Аналитик', company: 'Прокуратура Алматинской области', text: 'Собрал данные более чем из 10 ведомств и свёл их по 80+ параметрам.' },
  { dates: 'Декабрь 2023 – январь 2025', role: 'Руководитель отдела разработки', company: 'NetDev (ТОО «Qala Agency»)', text: 'Организовал команду из 5 человек, сдали более 5 проектов.' },
  { dates: 'Июнь 2023 – июль 2024', role: 'Основатель и COO', company: 'ТОО «Seniora Web»', text: 'Нанимал команду, вёл договоры и общение с клиентами.' },
  { dates: 'Январь 2023 – июль 2024', role: 'Разработчик, ментор, затем технический директор', company: 'IT-холдинг «OZIMIZ.KZ»', text: 'Построил работу технического отдела с нуля и обучил более 10 студентов.' },
  { dates: 'Октябрь 2022 – июль 2023', role: 'Разработчик', company: 'ТОО «ClickLog»', text: 'Сделал личный кабинет с нуля и связал его с приложением на Unity.' },
  { dates: 'Май 2021 – октябрь 2022', role: 'Разработчик', company: 'ТОО «Rocket Study»', text: 'Модули LMS для «Атамекен» и Astana Hub, геймификация курсов.' },
  { dates: 'Февраль – май 2021', role: 'Разработчик', company: 'ТОО «Code Union»', text: 'Интернет-магазин с системой сетевого маркетинга и входом по SMS.' }
])

export const skills = typo([
  { title: 'Бизнес', text: 'Бизнес-трекинг, Customer Development, стратегическое планирование, продажи, маркетинг' },
  { title: 'Управление', text: 'Команды, Agile, найм, бюджет, KPI, техническая документация' },
  { title: 'Разработка', text: 'PHP, Laravel, Vue.js, JavaScript, MySQL, REST API, WordPress, Linux, Nginx, Git' },
  { title: 'AI', text: 'AI-инструменты в бизнесе и стартапах, AI-воркшопы' },
  { title: 'Мероприятия и обучение', text: 'Хакатоны, публичные выступления, менторство' },
  { title: 'Инструменты', text: 'Jira, Figma, Google Workspace' }
])

export const education = typo([
  { label: '2026 – 2030', title: 'Московский университет «Синергия»', text: 'Бакалавриат, менеджмент: управление проектами' },
  { label: '2019 – 2023', title: 'Инновационный технический колледж, Алматы', text: 'Техник по защите информации' },
  { label: 'Языки', title: 'Русский, казахский, английский' }
])

const reel = id => `https://www.instagram.com/reel/${id}/`

export const events = typo([
  { title: 'Workshop: Startup with AI', source: 'Instagram', url: reel('DOsIQeAjC52') },
  { title: 'AI workshop в детском доме', source: 'Instagram', url: reel('DPV-CHwDBPv') },
  { title: 'Hackathon Alatau Hub', source: 'Instagram', url: reel('DQkFh-sjBed') },
  { title: 'Demo Day Startup Orda', source: 'Instagram', url: reel('DRd2K5mDKKO') },
  { title: 'IDEA BATTLE Alatau Hub', source: 'Instagram', url: reel('DRza1tKDJ2e') },
  { title: 'Decentrathon 5.0', source: 'Instagram', url: reel('DWfp8J6jGmz') },
  { title: 'AI для стартапов: презентация для инвесторов', source: 'Instagram', url: reel('DXD7fRhDK4L') },
  { title: 'Open Day в Alatau Hub', source: 'Instagram', url: 'https://www.instagram.com/p/DY4ZoxcMVB7/' },
  { title: 'Pizza Pitch в Alatau Hub, видео 1', source: 'Instagram', url: reel('DPwRaJJDJFD') },
  { title: 'Pizza Pitch в Alatau Hub, видео 2', source: 'Instagram', url: reel('DRJ14YzjJWI') },
  { title: 'Pizza Pitch в Alatau Hub, видео 3', source: 'Instagram', url: reel('DRuQiDSDCMI') }
])

export const media = typo([
  { title: 'Интервью', source: 'YouTube', url: 'https://www.youtube.com/watch?v=t21nfEWAOjM' },
  { title: 'Дорога новым стартапам', source: 'YouTube', url: 'https://www.youtube.com/watch?v=H4Xv2kHH-Nk' },
  { title: 'Развитие стартапов в Алматинской области', source: 'gov.kz', url: 'https://www.gov.kz/memleket/entities/almobl/press/news/details/1029144' },
  { title: 'Digital Qazaqstan 2026', source: 'Qonaev TV', url: 'https://qonaevtv.kz/ru/news/society-and-politics/2304-v-konaeve-podveli-itogi-polufinala-digital-qazaqstan-battle' },
  { title: 'OquMarket: образовательный маркетплейс', source: 'Astana Hub', url: 'https://astanahub.com/ru/blog/innovatsionnyi-obrazovatelnyi-marketpleis-meniaiushchii-podkhod-k-obucheniiu-v-kazakhstane1746186569' },
  { title: 'Практические навыки для цифрового будущего', source: 'Огни Алатау', url: 'https://ognialatau.kz/news/cat-1/38217/' },
  { title: 'Площадка для стартапов', source: 'Огни Алатау', url: 'https://ognialatau.kz/news/cat-12/34373/' },
  { title: 'Взгляд в будущее', source: 'Огни Алатау', url: 'https://ognialatau.kz/news/cat-1/44744' },
  { title: 'Запущен официальный сайт кандидата в президенты', source: 'Tengrinews', url: 'https://tengrinews.kz/kazakhstan_news/zapuschen-ofitsialnyiy-sayt-kandidata-prezidentyi-481646/' }
])

export const personal = typo([
  ['Дата рождения', '21 июня 2003'],
  ['Город', 'Конаев, Казахстан'],
  ['Семейное положение', 'Холост'],
  ['Водительские права', 'Нет'],
  ['Рост', '177 см'],
  ['Вес', '68 кг'],
  ['Цвет глаз', 'Серые'],
  ['Цвет волос', 'Брюнет (каштановый цвет)'],
  ['Группа крови', 'II положительная'],
  ['Тип личности', 'ENTJ-A (Commander)']
])
export const values = ['Люди', 'Гибкость', 'Результат', 'Отношения', 'Решимость', 'Обучаемость']
export const gear = typo([
  { kind: 'Телефон', model: 'iPhone 14 Pro Max', specs: '128 GB, чёрный' },
  { kind: 'Ноутбук', model: 'MacBook Pro 16.2″', specs: 'M1 Pro, 32 GB, 512 GB, серебристый' },
  { kind: 'Планшет', model: 'iPad 10', specs: 'A14, 128 GB, Wi-Fi, синий' },
  { kind: 'Часы', model: 'Apple Watch Series 7', specs: '41 mm, зелёный' },
  { kind: 'Наушники', model: 'AirPods Pro 2', specs: 'Lightning' }
])

// Профили для микроразметки. На страницах кнопки соцсетей ведут на Taplink (utils/taplink.js).
export const socials = [
  { name: 'Telegram-канал', key: 'telegram_channel', profile: 'https://t.me/shipulin_prime_channel' },
  { name: 'Telegram', key: 'telegram', profile: 'https://t.me/shipulin_prime' },
  { name: 'Instagram', key: 'instagram', profile: 'https://www.instagram.com/shipulin_prime' },
  { name: 'LinkedIn', key: 'linkedin', profile: 'https://www.linkedin.com/in/shipulinprime' },
  { name: 'Threads', key: 'threads', profile: 'https://www.threads.com/@shipulin_prime' },
  { name: 'TikTok', key: 'tiktok', profile: 'https://www.tiktok.com/@shipulin_prime' },
  { name: 'GitHub', key: 'github', profile: 'https://github.com/Sergey-Shipulin' }
]
