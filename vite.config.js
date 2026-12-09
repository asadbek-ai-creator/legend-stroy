import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// В `vite preview` (используется на Railway) неизвестные адреса по умолчанию
// получают index.html с кодом 200. Отдаём вместо этого dist/404.html с кодом 404,
// а адреса со слешем в конце перенаправляем (301) на канонический вариант без слеша.
// На Vercel это делает сама платформа (404.html + cleanUrls в vercel.json).
function previewNotFound() {
  return {
    name: 'preview-404',
    configurePreviewServer(server) {
      const dist = path.resolve(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url || '/').split(/[?#]/)[0])
        if (url === '/' || path.extname(url)) return next()
        // Без слеша в конце (как trailingSlash: false на Vercel): /uz/ → 301 → /uz
        if (url.endsWith('/')) {
          const q = (req.url || '').includes('?') ? req.url.slice(req.url.indexOf('?')) : ''
          res.statusCode = 301
          res.setHeader('Location', encodeURI(url.replace(/\/+$/, '')) + q)
          return res.end()
        }
        const clean = url.replace(/\/+$/, '')
        if (fs.existsSync(path.join(dist, `${clean}.html`)) || fs.existsSync(path.join(dist, clean, 'index.html'))) return next()
        const notFound = path.join(dist, '404.html')
        if (!fs.existsSync(notFound)) return next()
        res.statusCode = 404
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(fs.readFileSync(notFound))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), previewNotFound()],
  // Год сборки — для копирайта в футере (одинаков в SSR и в браузере, без расхождений при гидратации).
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
})
