import { categoryPages } from './data/categories'

export const HOME_META = {
  title: 'Legend Stroy — магазин стройматериалов в Нукусе | Knauf, краски',
  description:
    'Legend Stroy в Нукусе: Knauf, гипсокартон, краски, штукатурка, гидроизоляция. Склад 10 000 м², доставка по городу в день заказа. Звоните: +998 91 303-47-77',
}

export const NOT_FOUND_META = {
  title: 'Страница не найдена — Legend Stroy',
  description: 'Такой страницы нет. Перейдите на главную или в каталог строительных материалов Legend Stroy в Нукусе.',
}

// Все публичные страницы сайта (попадают в sitemap.xml и пререндер).
export const routes = [
  { path: '/', type: 'home', meta: HOME_META },
  ...categoryPages.map((c) => ({ path: `/${c.slug}`, type: 'category', slug: c.slug, meta: c.meta })),
]

export const notFoundRoute = { path: '/404', type: 'notFound', meta: NOT_FOUND_META, noindex: true }

export function normalizePath(pathname = '/') {
  let p = pathname.split(/[?#]/)[0] || '/'
  p = p.replace(/\.html$/, '').replace(/\/index$/, '/')
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p || '/'
}

export function resolveRoute(pathname) {
  const p = normalizePath(pathname)
  return routes.find((r) => r.path === p) || notFoundRoute
}
