// Сборка локализованных данных сайта для каждой языковой версии.
import { LOCALES, localeByCode, DEFAULT_LOCALE } from './locales'
import { translitDeep } from './translit'
import ruUi from './content/ru-ui'
import uz from './content/uz'
import kaa from './content/kaa'
import { categoryPages as ruCategories, HUB_SLUG } from '../data/categories'
import { products as ruProducts } from '../data/products'
import { BUSINESS } from '../data/business'

const RU = {
  ui: ruUi,
  homeMeta: {
    title: 'Legend Stroy — магазин стройматериалов в Нукусе | Knauf, краски',
    description:
      'Legend Stroy в Нукусе: Knauf, гипсокартон, краски, штукатурка, гидроизоляция. Склад 10 000 м², доставка по городу в день заказа. Звоните: +998 91 303-47-77',
  },
  notFoundMeta: {
    title: 'Страница не найдена — Legend Stroy',
    description: 'Такой страницы нет. Перейдите на главную или в каталог строительных материалов Legend Stroy в Нукусе.',
  },
  business: {
    city: BUSINESS.city, street: BUSINESS.street, addressFull: BUSINESS.addressFull, region: BUSINESS.region,
    hours: BUSINESS.hours, warehouse: BUSINESS.warehouse, delivery: BUSINESS.delivery,
  },
  slugs: Object.fromEntries(ruCategories.map((c) => [c.slug, c.slug])),
  categories: {},
  products: {},
}

const BASE = { ru: RU, uz, kaa }
export const PAGE_IDS = ruCategories.map((c) => c.slug)
export { HUB_SLUG }

function build(locale) {
  const src = locale.translit ? translitDeep(BASE[locale.base], locale.translit) : BASE[locale.base]
  const homePath = locale.prefix || '/'
  const pathFor = (id) => `${locale.prefix}/${src.slugs[id]}`
  const pages = ruCategories.map((c) => ({ ...c, ...(src.categories[c.slug] || {}), id: c.slug, slug: src.slugs[c.slug], path: pathFor(c.slug) }))
  const products = ruProducts.map((p) => ({ ...p, ...(src.products[p.id] || {}) }))
  return {
    locale,
    ui: src.ui,
    homeMeta: src.homeMeta,
    notFoundMeta: src.notFoundMeta,
    business: { ...BUSINESS, ...src.business },
    pages,
    pageById: Object.fromEntries(pages.map((p) => [p.id, p])),
    products,
    productsByTag: (tag) => products.filter((p) => p.tags.includes(tag)),
    homePath,
    hubPath: pathFor(HUB_SLUG),
    pathFor,
    // Путь к якорю главной страницы этой версии: '/#about', '/uz#about'
    homeAnchor: (hash) => `${locale.prefix || '/'}#${hash}`,
  }
}

const cache = Object.fromEntries(LOCALES.map((l) => [l.code, build(l)]))
export const getSite = (code) => cache[code] || cache[DEFAULT_LOCALE.code]

// Все языковые версии одной страницы (для hreflang и переключателя языка).
export function alternatesFor(key) {
  return LOCALES.map((l) => {
    const s = cache[l.code]
    return { locale: l, path: key === 'home' ? s.homePath : s.pathFor(key) }
  })
}

export { LOCALES, localeByCode, DEFAULT_LOCALE }
