import { inject, provide } from 'vue'
import { BLOG_URL } from '../data/navigation'

// Соцсети собраны на Taplink, ссылки на него идут с UTM-метками:
//   utm_campaign — страница сайта (home, about, about_projects, tools_hadi…),
//   utm_content  — место ссылки на странице (contact, footer, about_links).
// Taplink передаёт эти метки дальше, в ссылки на соцсети.
const TAPLINK_URL = 'https://taplink.sergeyshipulin.kz/'
const PAGE = Symbol('page')

const pageName = path => path.split('/').filter(Boolean).join('_').replace(/-/g, '_') || 'home'

export const providePage = path => provide(PAGE, pageName(path))

const useTagged = url => {
  const page = inject(PAGE)
  return place => url + '?' + new URLSearchParams({
    utm_source: 'sergeyshipulin.kz',
    utm_medium: 'referral',
    utm_campaign: page,
    utm_content: place
  })
}

export const useTaplink = () => useTagged(TAPLINK_URL)

// Ссылка «Блог» в меню и подвале: те же метки, место — header, menu или footer
export function useBlogLinks() {
  const blog = useTagged(BLOG_URL)
  return (links, place) => links.map(l => l.href === BLOG_URL ? { ...l, href: blog(place) } : l)
}
