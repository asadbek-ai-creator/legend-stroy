// Пререндер: для каждой страницы из src/routes.js (все языковые версии) создаёт готовый HTML
// (контент + title/description/canonical/hreflang/OG/JSON-LD), а также 404.html,
// robots.txt, sitemap.xml (с hreflang) и llms.txt. Домен берётся из VITE_SITE_URL (.env).
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const env = loadEnv('production', root, 'VITE_')
const SITE_URL = (env.VITE_SITE_URL || 'https://legendstroy.uz').replace(/\/$/, '')

const { render, routes, notFoundRoute, BUSINESS, getSite, LOCALES } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
const headRe = /<!--app-head-->[\s\S]*?<!--\/app-head-->/
const rootMarker = '<div id="root"></div>'
const langRe = /<html lang="[^"]*">/
if (!headRe.test(template) || !template.includes(rootMarker) || !langRe.test(template)) {
  throw new Error('В dist/index.html не найдены маркеры <!--app-head-->, <div id="root"></div> или <html lang>')
}

const fileFor = (p) => (p === '/' ? 'index.html' : `${p.slice(1)}.html`)
const urlFor = (p) => (p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}`)

function writePage(route, file) {
  const { html, head, lang } = render(route)
  const out = template
    .replace(langRe, () => `<html lang="${lang}">`)
    .replace(headRe, () => head)
    .replace(rootMarker, () => `<div id="root">${html}</div>`)
  const target = path.join(dist, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, out)
  return html.length
}

for (const route of routes) {
  const size = writePage(route, fileFor(route.path))
  console.log(`  ✓ ${route.path.padEnd(40)} → ${fileFor(route.path)} (${size} символов)`)
}
writePage(notFoundRoute, '404.html')
console.log('  ✓ 404                                      → 404.html (noindex)')

// robots.txt: поиск и AI-поиск не ограничиваем (User-agent: *). Политику для
// обучающих краулеров (GPTBot, Google-Extended и др.) решает владелец — см. docs/seo.
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

// lastmod — дата последнего коммита, менявшего контент/шаблоны; без git поле опускаем.
function contentLastmod() {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', 'src', 'index.html'], { cwd: root, encoding: 'utf-8' }).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null
  } catch {
    return null
  }
}
const lastmod = contentLastmod()
const xmlEsc = (s) => s.replace(/&/g, '&amp;')
const urls = routes
  .map((r) => {
    const alts = routes.filter((a) => a.key === r.key)
    const def = alts.find((a) => a.locale === 'ru')
    const links = [
      ...alts.map((a) => `    <xhtml:link rel="alternate" hreflang="${getSite(a.locale).locale.lang}" href="${xmlEsc(urlFor(a.path))}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEsc(urlFor(def.path))}" />`,
    ].join('\n')
    return `  <url>\n    <loc>${xmlEsc(urlFor(r.path))}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n${links}\n  </url>`
  })
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
)

// llms.txt — краткая карта сайта для AI-систем (только проверенные данные).
const ru = getSite('ru')
const lines = [
  `# ${BUSINESS.name}`,
  '',
  `> Магазин строительных материалов в Нукусе (Республика Каракалпакстан), работает с ${BUSINESS.foundingYear} года. Бренды: ${BUSINESS.brands.join(', ')}. Склад ${BUSINESS.warehouse}, ${BUSINESS.delivery}. Сайт на русском, узбекском и каракалпакском языках (латиница и кириллица).`,
  '',
  '## Страницы (русский)',
  ...routes
    .filter((r) => r.locale === 'ru')
    .map((r) => `- [${r.type === 'category' ? ru.pageById[r.id].h1 : 'Главная'}](${urlFor(r.path)}): ${r.meta.description}`),
  '',
  '## Другие языки',
  ...LOCALES.filter((l) => l.code !== 'ru').map((l) => `- [${l.name}](${urlFor(getSite(l.code).homePath)}): ${getSite(l.code).homeMeta.description}`),
  '',
  '## Контакты',
  `- Адрес: ${BUSINESS.addressFull}`,
  `- Телефон: ${BUSINESS.phoneDisplay}`,
  `- Email: ${BUSINESS.email}`,
  `- Режим работы: ${BUSINESS.hours}`,
  '',
]
fs.writeFileSync(path.join(dist, 'llms.txt'), lines.join('\n'))

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`✓ Пререндер: ${routes.length} страниц + 404, sitemap.xml, robots.txt и llms.txt для ${SITE_URL}`)
