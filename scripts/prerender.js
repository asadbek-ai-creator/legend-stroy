// Пререндер: вставляет HTML, отрисованный на сервере, в dist/index.html,
// и генерирует robots.txt / sitemap.xml из VITE_SITE_URL.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const env = loadEnv('production', root, 'VITE_')
const SITE_URL = (env.VITE_SITE_URL || 'https://legendstroy.uz').replace(/\/$/, '')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const appHtml = render()

const indexPath = path.join(dist, 'index.html')
const template = fs.readFileSync(indexPath, 'utf-8')
const marker = '<div id="root"></div>'
if (!template.includes(marker)) throw new Error('Не найден <div id="root"></div> в dist/index.html')
fs.writeFileSync(indexPath, template.replace(marker, `<div id="root">${appHtml}</div>`))

const host = new URL(SITE_URL).host
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nHost: ${host}\nSitemap: ${SITE_URL}/sitemap.xml\n`,
)

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`✓ Пререндер готов (${appHtml.length} символов HTML), robots.txt и sitemap.xml для ${SITE_URL}`)
