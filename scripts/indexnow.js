// После публикации сообщает Яндексу и Bing адреса страниц из sitemap.xml (протокол IndexNow).
// Google его не поддерживает: он берёт адреса из sitemap.xml сам.
// Ключ не секретный: он лежит на сайте в файле public/<ключ>.txt и подтверждает владельца.
const fs = require('fs')
const path = require('path')

const key = '52f225a99ef471cc88652976b6bfda12'
const host = 'sergeyshipulin.kz'

async function main() {
  const sitemap = fs.readFileSync(path.join(__dirname, '..', 'dist', 'sitemap.xml'), 'utf8')
  const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList })
  })
  if (!res.ok) throw new Error(`IndexNow ответил ${res.status}: ${await res.text()}`)
  console.log(`IndexNow принял адреса: ${urlList.length}`)
}

main().catch(e => {
  console.error(e)
  process.exit(1)
})
