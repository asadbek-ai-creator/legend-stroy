// Регрессионные SEO-проверки собранного сайта (dist/). Запуск: npm run build && npm run test:seo
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const SITE = (loadEnv('production', root, 'VITE_').VITE_SITE_URL || 'https://legendstroy.uz').replace(/\/$/, '')

const errors = []
const fail = (m) => errors.push(m)
const read = (f) => fs.readFileSync(path.join(dist, f), 'utf-8')

const sitemap = read('sitemap.xml')
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
if (!locs.length) fail('sitemap.xml пуст')
if (new Set(locs).size !== locs.length) fail('sitemap.xml: дубликаты URL')

const robots = read('robots.txt')
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail('robots.txt: нет ссылки на sitemap')
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt блокирует весь сайт')
if (!fs.existsSync(path.join(dist, 'llms.txt'))) fail('нет llms.txt')

const titles = new Map()
const descs = new Map()
const fileFor = (u) => {
  const p = u.replace(SITE, '') || '/'
  return p === '/' ? 'index.html' : `${p.slice(1)}.html`
}
const routeExists = (href) => {
  const p = href.split(/[?#]/)[0]
  if (!p || p === '/') return true
  return fs.existsSync(path.join(dist, `${p.slice(1)}.html`)) || fs.existsSync(path.join(dist, p.slice(1)))
}

for (const loc of locs) {
  if (!loc.startsWith(`${SITE}/`)) fail(`${loc}: домен не совпадает с VITE_SITE_URL`)
  const file = fileFor(loc)
  if (!fs.existsSync(path.join(dist, file))) { fail(`${loc}: нет файла ${file}`); continue }
  const h = read(file)
  const one = (re, what) => { const m = h.match(re); if (!m) fail(`${loc}: нет ${what}`); return m?.[1] }
  const title = one(/<title>(.*?)<\/title>/, 'title')
  const desc = one(/<meta name="description" content="(.*?)"/, 'description')
  const canon = one(/<link rel="canonical" href="(.*?)"/, 'canonical')
  if (canon && canon !== loc) fail(`${loc}: canonical=${canon}`)
  if (/noindex/i.test(h.match(/<meta name="robots" content="(.*?)"/)?.[1] || '')) fail(`${loc}: noindex на индексируемой странице`)
  if (!/<html lang="ru"/.test(h)) fail(`${loc}: нет lang="ru"`)
  if (title) { if (title.length > 70) fail(`${loc}: title ${title.length} симв.`); if (titles.has(title)) fail(`${loc}: дубль title с ${titles.get(title)}`); titles.set(title, loc) }
  if (desc) { if (desc.length < 70 || desc.length > 170) fail(`${loc}: description ${desc.length} симв.`); if (descs.has(desc)) fail(`${loc}: дубль description`); descs.set(desc, loc) }
  for (const p of ['og:title', 'og:description', 'og:url', 'og:image']) if (!h.includes(`property="${p}"`)) fail(`${loc}: нет ${p}`)
  const h1s = h.match(/<h1[\s>]/g) || []
  if (h1s.length !== 1) fail(`${loc}: h1 = ${h1s.length}`)
  for (const img of h.match(/<img[^>]*>/g) || []) if (!/ alt="[^"]+"/.test(img)) fail(`${loc}: img без alt: ${img.slice(0, 80)}`)
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try {
      const j = JSON.parse(m[1].replace(/\\u003c/g, '<'))
      if (!j['@context'] || !Array.isArray(j['@graph'])) fail(`${loc}: JSON-LD без @context/@graph`)
    } catch (e) { fail(`${loc}: JSON-LD не парсится (${e.message})`) }
  }
  if (!h.includes('application/ld+json')) fail(`${loc}: нет JSON-LD`)
  for (const m of h.matchAll(/<a [^>]*href="(\/[^"]*)"/g)) if (!routeExists(m[1])) fail(`${loc}: битая внутренняя ссылка ${m[1]}`)
}

const nf = read('404.html')
if (!/noindex/.test(nf)) fail('404.html без noindex')
if (/rel="canonical"/.test(nf)) fail('404.html с canonical')

if (errors.length) {
  console.error(`✗ SEO-проверки: ${errors.length} ошибок`)
  errors.forEach((e) => console.error('  - ' + e))
  process.exit(1)
}
console.log(`✓ SEO-проверки пройдены: ${locs.length} страниц (title, description, canonical, h1, alt, JSON-LD, ссылки, sitemap, robots, llms.txt)`)
