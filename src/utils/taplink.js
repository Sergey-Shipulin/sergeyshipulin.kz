import { inject, provide } from 'vue'

// Соцсети собраны на Taplink, ссылки на него идут с UTM-метками:
//   utm_campaign — страница сайта (home, about, about_projects, tools_hadi…),
//   utm_content  — место ссылки на странице (contact, footer, about_links).
// Taplink передаёт эти метки дальше, в ссылки на соцсети.
const TAPLINK_URL = 'https://taplink.sergeyshipulin.kz/'
const PAGE = Symbol('page')

const pageName = path => path.split('/').filter(Boolean).join('_').replace(/-/g, '_') || 'home'

export const providePage = path => provide(PAGE, pageName(path))

export function useTaplink() {
  const page = inject(PAGE)
  return place => TAPLINK_URL + '?' + new URLSearchParams({
    utm_source: 'sergeyshipulin.kz',
    utm_medium: 'referral',
    utm_campaign: page,
    utm_content: place
  })
}
