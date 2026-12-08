// Генерирует SEO-теги <head> для каждой страницы при пререндере.
import { SITE_URL } from '../config/site'
import { BUSINESS } from '../data/business'
import { categoryBySlug, HUB_SLUG } from '../data/categories'

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export const canonicalFor = (path) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`)

const BUSINESS_ID = `${SITE_URL}/#business`
const WEBSITE_ID = `${SITE_URL}/#website`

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

export function breadcrumbTrail(slug) {
  const trail = [{ name: 'Главная', path: '/' }]
  const page = categoryBySlug[slug]
  if (!page) return trail
  if (!page.hub) trail.push({ name: categoryBySlug[HUB_SLUG].breadcrumb, path: `/${HUB_SLUG}` })
  trail.push({ name: page.breadcrumb, path: `/${slug}` })
  return trail
}

function schemaFor(route) {
  const graph = [businessSchema()]
  if (route.type === 'home') {
    graph.push({
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: BUSINESS.name,
      inLanguage: 'ru',
      publisher: { '@id': BUSINESS_ID },
    })
  }
  if (route.type === 'category') {
    const page = categoryBySlug[route.slug]
    const url = canonicalFor(route.path)
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${url}#webpage`,
      url,
      name: page.h1,
      description: page.meta.description,
      inLanguage: 'ru',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': BUSINESS_ID },
      breadcrumb: { '@id': `${url}#breadcrumb` },
    })
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: breadcrumbTrail(route.slug).map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: canonicalFor(b.path),
      })),
    })
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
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
    tags.push(
      '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />',
      `<link rel="canonical" href="${url}" />`,
      '<meta property="og:type" content="website" />',
      '<meta property="og:locale" content="ru_RU" />',
      '<meta property="og:site_name" content="Legend Stroy" />',
      `<meta property="og:title" content="${esc(title)}" />`,
      `<meta property="og:description" content="${esc(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${ogImage}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Legend Stroy — строительные материалы в Нукусе" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${esc(title)}" />`,
      `<meta name="twitter:description" content="${esc(description)}" />`,
      `<meta name="twitter:image" content="${ogImage}" />`,
      `<script type="application/ld+json">${JSON.stringify(schemaFor(route)).replace(/</g, '\\u003c')}</script>`,
    )
  }
  return tags.join('\n    ')
}
