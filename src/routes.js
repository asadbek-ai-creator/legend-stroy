import { LOCALES, getSite, PAGE_IDS } from './i18n/index'

// Все публичные страницы всех языковых версий (попадают в sitemap.xml и пререндер).
// key — общий идентификатор страницы во всех языках ('home' или id категории): по нему строятся hreflang.
export const routes = LOCALES.flatMap((l) => {
  const site = getSite(l.code)
  return [
    { path: site.homePath, type: 'home', key: 'home', locale: l.code, meta: site.homeMeta },
    ...PAGE_IDS.map((id) => {
      const page = site.pageById[id]
      return { path: page.path, type: 'category', key: id, id, locale: l.code, meta: page.meta }
    }),
  ]
})

export const notFoundRoute = { path: '/404', type: 'notFound', key: null, locale: 'ru', meta: getSite('ru').notFoundMeta, noindex: true }

export function normalizePath(pathname = '/') {
  let p = pathname.split(/[?#]/)[0] || '/'
  try { p = decodeURIComponent(p) } catch { /* оставляем как есть */ }
  p = p.replace(/\.html$/, '').replace(/\/index$/, '/')
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p || '/'
}

export function resolveRoute(pathname) {
  const p = normalizePath(pathname)
  return routes.find((r) => r.path === p) || notFoundRoute
}
