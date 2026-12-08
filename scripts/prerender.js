// Пререндер: для каждой страницы из src/routes.js создаёт готовый HTML
// (контент + title/description/canonical/OG/JSON-LD), а также 404.html,
// robots.txt и sitemap.xml. Домен берётся из VITE_SITE_URL (.env).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const env = loadEnv('production', root, 'VITE_')
const SITE_URL = (env.VITE_SITE_URL || 'https://legendstroy.uz').replace(/\/$/, '')

const { render, routes, notFoundRoute } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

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

const host = new URL(SITE_URL).host
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nHost: ${host}\nSitemap: ${SITE_URL}/sitemap.xml\n`,
)

const today = new Date().toISOString().slice(0, 10)
const urls = routes
  .map((r) => {
    const loc = r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`
    const priority = r.path === '/' ? '1.0' : '0.8'
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${priority}</priority>\n  </url>`
  })
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`✓ Пререндер: ${routes.length} страниц + 404, sitemap.xml и robots.txt для ${SITE_URL}`)
