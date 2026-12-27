import { typo } from '../../utils/typography'
import goals from './goals'
import canvas from './canvas'
import traction from './traction'
import hadi from './hadi'
import agile from './agile'

// Страницы раздела «Инструменты». Чтобы добавить новую, создайте файл рядом
// и допишите его сюда: меню, каталог, карта сайта и HTML соберутся сами.
export const tools = typo([goals, canvas, traction, hadi, agile])

export const hub = {
  path: '/tools/',
  name: 'Инструменты',
  metaTitle: 'Инструменты трекинга: цели, Product Canvas, HADI, Agile — Сергей Шипулин',
  description: 'Пять инструментов бизнес-трекинга с шаблонами, статьями и чек-листами: целеполагание, Product Canvas, трекшн-карта, HADI-циклы и Agile.'
}

export const pages = [hub, ...tools]
export const findPage = path => pages.find(p => p.path === path.replace(/\/?$/, '/')) || hub
