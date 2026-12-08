import { categoryBySlug, categoryPages } from '../data/categories'
import { products, productsByTag } from '../data/products'
import { BUSINESS } from '../data/business'
import { breadcrumbTrail } from '../seo/head'
import Breadcrumbs from '../components/Breadcrumbs'
import SectionLabel from '../components/SectionLabel'
import CategoryCards from '../components/CategoryCards'
import ContactSection from '../components/ContactSection'
import { ProductCard } from '../components/Catalog'

const h2Style = { fontFamily: "'Unbounded', sans-serif", fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1.05, textTransform: 'uppercase' }

export default function CategoryPage({ slug }) {
  const page = categoryBySlug[slug]
  const items = page.hub
    ? page.featured.map((id) => products.find((p) => p.id === id)).filter(Boolean)
    : productsByTag(page.tag)
  const otherCategories = categoryPages.filter((c) => !c.hub).map((c) => c.slug)

  return (
    <>
      {/* Первый экран */}
      <section id="top" className="cat-hero" aria-labelledby="page-title">
        <Breadcrumbs items={breadcrumbTrail(slug)} />
        <div className="cat-hero-grid">
          <div>
            <SectionLabel style={{ marginBottom: 20 }}>{page.eyebrow}</SectionLabel>
            <h1 id="page-title" className="text-fluid-h1" style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 900, lineHeight: 1.05, letterSpacing: '-2px', color: '#1C1C1E', marginBottom: 24, textTransform: 'uppercase' }}>
              {page.h1}
            </h1>
            {page.lead.map((p, i) => (
              <p key={i} style={{ fontSize: 15, color: '#3A3A3C', lineHeight: 1.8, fontWeight: 300, marginBottom: 14, maxWidth: 560 }}>{p}</p>
            ))}
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }}>
              <a href={BUSINESS.phoneHref} className="btn-primary">Позвонить: {BUSINESS.phoneDisplay}</a>
              <a href="#contact" className="btn-outline">Запросить цену</a>
            </div>
            <ul className="cat-facts">
              <li><strong>{BUSINESS.warehouse}</strong><span>склад в Нукусе</span></li>
              <li><strong>1 день</strong><span>доставка по городу</span></li>
              <li><strong>с {BUSINESS.foundingYear}</strong><span>на рынке</span></li>
            </ul>
          </div>
          <div className="cat-hero-img">
            <img src={page.heroImg} alt={page.heroAlt} width={900} height={675} fetchPriority="high" decoding="async" />
          </div>
        </div>
      </section>

      {/* Хаб: все категории */}
      {page.hub && (
        <CategoryCards
          id="categories"
          slugs={otherCategories}
          label="Каталог"
          title="Категории стройматериалов"
          intro="Выберите раздел, чтобы посмотреть товары, советы по выбору и ответы на частые вопросы."
          background="#EDE8E0"
        />
      )}

      {/* Товары */}
      <section id="products" className="section-padding" aria-labelledby="products-title">
        <div style={{ marginBottom: 40, maxWidth: 720 }}>
          <SectionLabel>Товары</SectionLabel>
          <h2 id="products-title" className="text-fluid-h2" style={{ ...h2Style, color: '#1C1C1E' }}>{page.productsTitle}</h2>
          <p style={{ fontSize: 15, color: '#8E8E93', lineHeight: 1.8, fontWeight: 300, marginTop: 16 }}>{page.productsIntro}</p>
        </div>
        <div className="grid-4">
          {items.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {/* Преимущества */}
      <section className="section-padding" style={{ background: '#1C1C1E' }} aria-labelledby="benefits-title">
        <SectionLabel>Преимущества</SectionLabel>
        <h2 id="benefits-title" className="text-fluid-h2" style={{ ...h2Style, color: '#fff', marginBottom: 40 }}>{page.benefitsTitle}</h2>
        <div className="grid-4">
          {page.benefits.map((b, i) => (
            <div key={b.title} className="benefit-card">
              <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 11, fontWeight: 700, color: '#E8620A', letterSpacing: 1, marginBottom: 14 }}>{String(i + 1).padStart(2, '0')}</div>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: '#fff', marginBottom: 8 }}>{b.title}</h3>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,.5)', lineHeight: 1.7 }}>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Применение и FAQ */}
      <section className="section-padding" aria-label="Применение и частые вопросы">
        <div className="cat-two-col">
          <div>
            <SectionLabel>Применение</SectionLabel>
            <h2 className="text-fluid-h2" style={{ ...h2Style, color: '#1C1C1E', marginBottom: 28 }}>{page.usesTitle}</h2>
            <ul className="uses-list">
              {page.uses.map((u) => <li key={u}>{u}</li>)}
            </ul>
          </div>
          <div id="faq">
            <SectionLabel>Вопросы и ответы</SectionLabel>
            <h2 className="text-fluid-h2" style={{ ...h2Style, color: '#1C1C1E', marginBottom: 28 }}>Частые вопросы</h2>
            <div className="faq-list">
              {page.faq.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary><h3>{f.q}</h3><span aria-hidden="true" className="faq-icon">+</span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Перелинковка */}
      {!page.hub && (
        <CategoryCards
          id="related"
          slugs={page.related}
          label="Смотрите также"
          title="Другие категории"
          intro={<>Все разделы магазина — на странице <a href="/stroymaterialy-nukus" className="text-link">стройматериалы в Нукусе</a>.</>}
          background="#EDE8E0"
        />
      )}

      <ContactSection />
    </>
  )
}
