// Генерирует SEO-теги <head> для каждой страницы при пререндере.
import { SITE_URL } from '../config/site'
import { BUSINESS } from '../data/business'
import { getSite, alternatesFor, localeByCode, DEFAULT_LOCALE, HUB_SLUG } from '../i18n/index'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const canonicalFor = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`)

const BUSINESS_ID = `${SITE_URL}/#business`
const websiteId = (site) => `${canonicalFor(site.homePath).replace(/\/$/, '')}/#website`

export function businessSchema() {
  return {
    '@type': 'HomeAndConstructionBusiness',
    '@id': BUSINESS_ID,
    name: BUSINESS.name,
    description:
      'Магазин строительных материалов в Нукусе: Knauf, гипсокартон, краски, штукатурка, гидроизоляция, крепёж.',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    foundingDate: BUSINESS.foundingYear,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.region,
      addressCountry: BUSINESS.country,
    },
    areaServed: [
      { '@type': 'City', name: 'Нукус' },
      { '@type': 'AdministrativeArea', name: 'Республика Каракалпакстан' },
    ],
    knowsLanguage: ['ru', 'uz', 'kaa'],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: BUSINESS.opens,
        closes: BUSINESS.closes,
      },
    ],
    brand: BUSINESS.brands.map((name) => ({ '@type': 'Brand', name })),
    ...(BUSINESS.geo ? { geo: { '@type': 'GeoCoordinates', ...BUSINESS.geo } } : {}),
    ...(BUSINESS.mapUrl ? { hasMap: BUSINESS.mapUrl } : {}),
  }
}

// Хлебные крошки для страницы категории в нужной языковой версии.
export function breadcrumbTrail(site, id) {
  const trail = [{ name: site.ui.breadcrumbs.home, path: site.homePath }]
  const page = site.pageById[id]
  if (!page) return trail
  if (!page.hub) trail.push({ name: site.pageById[HUB_SLUG].breadcrumb, path: site.hubPath })
  trail.push({ name: page.breadcrumb, path: page.path })
  return trail
}

function schemaFor(route, site) {
  const lang = site.locale.lang
  const graph = [businessSchema()]
  const wsId = websiteId(site)
  graph.push({
    '@type': 'WebSite',
    '@id': wsId,
    url: canonicalFor(site.homePath),
    name: BUSINESS.name,
    inLanguage: lang,
    publisher: { '@id': BUSINESS_ID },
  })
  if (route.type === 'category') {
    const page = site.pageById[route.id]
    const url = canonicalFor(route.path)
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: page.h1,
      description: page.meta.description,
      inLanguage: lang,
      isPartOf: { '@id': wsId },
      about: { '@id': BUSINESS_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    })
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: breadcrumbTrail(site, route.id).map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: canonicalFor(b.path),
      })),
    })
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      inLanguage: lang,
      mainEntity: page.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export function buildHead(route) {
  const site = getSite(route.locale)
  const { title, description } = route.meta
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
  ]
  if (route.noindex) {
    tags.push('<meta name="robots" content="noindex, follow" />')
  } else {
    const url = canonicalFor(route.path)
    const ogImage = `${SITE_URL}/og-image.jpg`
    const alternates = alternatesFor(route.key)
    tags.push(
      '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
      `<link rel="canonical" href="${url}" />`,
      ...alternates.map((a) => `<link rel="alternate" hreflang="${a.locale.lang}" href="${canonicalFor(a.path)}" />`),
      `<link rel="alternate" hreflang="x-default" href="${canonicalFor(alternates.find((a) => a.locale.code === DEFAULT_LOCALE.code).path)}" />`,
      '<meta property="og:type" content="website" />',
      `<meta property="og:locale" content="${site.locale.ogLocale}" />`,
      ...alternates
        .filter((a) => a.locale.ogLocale !== site.locale.ogLocale)
        .map((a) => a.locale.ogLocale)
        .filter((v, i, arr) => arr.indexOf(v) === i)
        .map((v) => `<meta property="og:locale:alternate" content="${v}" />`),
      '<meta property="og:site_name" content="Legend Stroy" />',
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${ogImage}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${esc(site.ui.nav.logoAlt)}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${esc(title)}" />`,
      `<meta name="twitter:description" content="${esc(description)}" />`,
      `<meta name="twitter:image" content="${ogImage}" />`,
      `<script type="application/ld+json">${JSON.stringify(schemaFor(route, site)).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return tags.join('\n    ')
}

export const htmlLangFor = (route) => (localeByCode[route.locale] || DEFAULT_LOCALE).lang
