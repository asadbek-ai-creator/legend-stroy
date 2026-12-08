import { categoryPages } from '../data/categories'
import CategoryCards from '../components/CategoryCards'
import ContactSection from '../components/ContactSection'

export default function NotFoundPage() {
  return (
    <>
      <section className="cat-hero" aria-labelledby="nf-title" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 'clamp(64px, 10vw, 140px)', fontWeight: 900, color: '#E8620A', lineHeight: 1, letterSpacing: '-4px' }} aria-hidden="true">404</div>
        <h1 id="nf-title" className="text-fluid-h2" style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 800, letterSpacing: '-1.5px', color: '#1C1C1E', margin: '16px 0', textTransform: 'uppercase' }}>
          Страница не найдена
        </h1>
        <p style={{ fontSize: 15, color: '#8E8E93', lineHeight: 1.8, fontWeight: 300, maxWidth: 520, marginBottom: 32 }}>
          Возможно, адрес набран с ошибкой или страница была перемещена. Перейдите на главную или выберите нужную категорию ниже.
        </p>
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <a href="/" className="btn-primary">На главную</a>
          <a href="/stroymaterialy-nukus" className="btn-outline">Все стройматериалы</a>
        </div>
      </section>
      <CategoryCards
        id="categories"
        slugs={categoryPages.filter((c) => !c.hub).map((c) => c.slug)}
        label="Каталог"
        title="Категории стройматериалов"
        background="#EDE8E0"
      />
      <ContactSection />
    </>
  )
}
