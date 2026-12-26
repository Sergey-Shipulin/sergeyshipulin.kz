// Вписывает готовый HTML в страницы dist, чтобы поисковики и превью ссылок
// видели текст без выполнения JavaScript. Из заготовки dist/tools.html
// делает страницы /tools/… и собирает sitemap.xml.
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const dist = path.join(root, 'dist')
const tmp = path.join(root, 'node_modules', '.cache', 'prerender')
const SITE = 'https://sergeyshipulin.kz'
const SLOT = '<div id="app"></div>'

function replaceOnce(text, pattern, value) {
  if (!pattern.test(text)) throw new Error(`В шаблоне страницы нет ${pattern}`)
  return text.replace(pattern, (_, before = '', after = '') => before + value + after)
}

function fillPage(template, html) {
  if (!template.includes(SLOT)) throw new Error(`В шаблоне страницы нет ${SLOT}`)
  if (!html.includes('<h1')) throw new Error('Страница отрендерилась без заголовка h1')

  // Все картинки и видео должны существовать в основной сборке.
  for (const [, url] of html.matchAll(/(?:src|srcset|poster)="(\/[^"]+)"/g)) {
    if (!fs.existsSync(path.join(dist, url))) throw new Error(`Нет файла ${url} в dist`)
  }
  return template.replace(SLOT, () => `<div id="app">${html}</div>`)
}

// Свои заголовок, описание, адрес и микроразметка вместо данных главной.
function toolsHead(template, page, hub) {
  const url = SITE + page.path
  const crumbs = [['Главная', SITE + '/'], ['Инструменты', SITE + hub.path]]
  if (page !== hub) crumbs.push([page.name, url])
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': page === hub ? 'CollectionPage' : 'WebPage',
        '@id': url,
        url,
        name: page.metaTitle,
        description: page.description,
        inLanguage: 'ru',
        isPartOf: { '@id': `${SITE}/#website` },
        author: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Сергей Шипулин', url: `${SITE}/` }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item }))
      }
    ]
  }
  return [
    [/(<title>)[^<]*(<\/title>)/, page.metaTitle],
    [/(<meta name="description" content=")[^"]*(")/, page.description],
    [/(<link rel="canonical" href=")[^"]*(")/, url],
    [/(<meta property="og:url" content=")[^"]*(")/, url],
    [/(<meta property="og:title" content=")[^"]*(")/, page.metaTitle],
    [/(<meta property="og:description" content=")[^"]*(")/, page.description],
    [/(<script type="application\/ld\+json">)[\s\S]*?(<\/script>)/, JSON.stringify(schema)]
  ].reduce((text, [pattern, value]) => replaceOnce(text, pattern, value), template)
}

async function main() {
  execFileSync(process.execPath, [require.resolve('@vue/cli-service/bin/vue-cli-service.js'), 'build'], {
    cwd: root,
    env: { ...process.env, PRERENDER_DIR: tmp },
    stdio: ['ignore', 'ignore', 'inherit']
  })
  const { render, renderTools, pages, hub } = require(path.join(tmp, 'prerender.js'))

  const home = path.join(dist, 'index.html')
  fs.writeFileSync(home, fillPage(fs.readFileSync(home, 'utf8'), await render()))

  const blank = path.join(dist, 'tools.html')
  const template = fs.readFileSync(blank, 'utf8')
  for (const page of pages) {
    const dir = path.join(dist, page.path)
    fs.mkdirSync(dir, { recursive: true })
    fs.writeFileSync(path.join(dir, 'index.html'), fillPage(toolsHead(template, page, hub), await renderTools(page.path)))
  }
  fs.rmSync(blank)
  fs.rmSync(tmp, { recursive: true, force: true })

  const urls = ['/', ...pages.map(p => p.path)].map(p => `  <url>\n    <loc>${SITE}${p}</loc>\n  </url>\n`).join('')
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}</urlset>\n`)

  console.log(`Готовый HTML вписан в главную и ${pages.length} страниц раздела /tools/`)
}

main().catch(e => {
  console.error(e)
  process.exit(1)
})
