// Пререндер: для каждой страницы из src/routes.js создаёт готовый HTML
// (контент + title/description/canonical/OG/JSON-LD), а также 404.html,
// robots.txt и sitemap.xml. Домен берётся из VITE_SITE_URL (.env).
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

const { render, routes, notFoundRoute, BUSINESS, categoryBySlug } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
const headRe = /<!--app-head-->[\s\S]*?<!--\/app-head-->/
const rootMarker = '<div id="root"></div>'
if (!headRe.test(template) || !template.includes(rootMarker)) {
  throw new Error('В dist/index.html не найдены маркеры <!--app-head--> или <div id="root"></div>')
}

const fileFor = (p) => (p === '/' ? 'index.html' : `${p.slice(1)}.html`)

function writePage(route, file) {
  const { html, head } = render(route)
  const out = template.replace(headRe, () => head).replace(rootMarker, () => `<div id="root">${html}</div>`)
  fs.writeFileSync(path.join(dist, file), out)
  return html.length
}

for (const route of routes) {
  const size = writePage(route, fileFor(route.path))
  console.log(`  ✓ ${route.path.padEnd(26)} → ${fileFor(route.path)} (${size} символов)`)
}
writePage(notFoundRoute, '404.html')
console.log('  ✓ 404                        → 404.html (noindex)')

// robots.txt: поиск и AI-поиск не ограничиваем (User-agent: *). Политику для
// обучающих краулеров (GPTBot, Google-Extended и др.) решает владелец — см. docs/seo.
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
)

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
const urls = routes
  .map((r) => {
    const loc = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`
    return `  <url>\n    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}\n  </url>`
  })
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

// llms.txt — краткая карта сайта для AI-систем (только проверенные данные из business.js/categories.js).
const lines = [
  `# ${BUSINESS.name}`,
  '',
  `> Магазин строительных материалов в Нукусе (Республика Каракалпакстан), работает с ${BUSINESS.foundingYear} года. Бренды: ${BUSINESS.brands.join(', ')}. Склад ${BUSINESS.warehouse}, ${BUSINESS.delivery}.`,
  '',
  '## Страницы',
  ...routes.map((r) => {
    const url = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`
    return `- [${r.type === 'category' ? categoryBySlug[r.slug].h1 : 'Главная'}](${url}): ${r.meta.description}`
  }),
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
