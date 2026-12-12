// Вписывает готовый HTML страницы в dist/index.html, чтобы поисковики
// и превью ссылок видели текст без выполнения JavaScript.
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const tmp = path.join(root, 'node_modules', '.cache', 'prerender')
const page = path.join(root, 'dist', 'index.html')
const SLOT = '<div id="app"></div>'

async function main() {
  execFileSync(process.execPath, [require.resolve('@vue/cli-service/bin/vue-cli-service.js'), 'build'], {
    cwd: root,
    env: { ...process.env, PRERENDER_DIR: tmp },
    stdio: ['ignore', 'ignore', 'inherit']
  })
  const html = await require(path.join(tmp, 'prerender.js')).render()
  fs.rmSync(tmp, { recursive: true, force: true })

  const template = fs.readFileSync(page, 'utf8')
  if (!template.includes(SLOT)) throw new Error(`В dist/index.html нет ${SLOT}`)
  if (!html.includes('<h1')) throw new Error('Страница отрендерилась без заголовка h1')

  // Все картинки и видео должны существовать в основной сборке.
  for (const [, url] of html.matchAll(/(?:src|srcset|poster)="(\/[^"]+)"/g)) {
    if (!fs.existsSync(path.join(root, 'dist', url))) throw new Error(`Нет файла ${url} в dist`)
  }

  fs.writeFileSync(page, template.replace(SLOT, () => `<div id="app">${html}</div>`))
  console.log(`Готовый HTML вписан в dist/index.html (${Math.round(html.length / 1024)} тыс. символов)`)
}

main().catch(e => {
  console.error(e)
  process.exit(1)
})
