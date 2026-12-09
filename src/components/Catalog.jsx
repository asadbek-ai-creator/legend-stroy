import { useState, useEffect, useRef } from 'react'
import { useSite } from '../i18n/context'


export function ProductCard({ product }) {
  const { ui } = useSite()
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); obs.disconnect() }
    }, { threshold: 0.08 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="reveal"
      style={visible ? { opacity: 1, transform: 'translateY(0)' } : {}}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        background: '#fff', borderRadius: 14, overflow: 'hidden',
        border: hovered ? '1px solid transparent' : '1px solid #E5E2DC',
        transition: 'all .3s', cursor: 'pointer',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 50px rgba(28,28,30,.12)' : 'none',
      }}>
        <div style={{ width: '100%', aspectRatio: '4/3', overflow: 'hidden', position: 'relative', background: '#EDE8E0' }}>
          <img src={product.img} alt={product.alt} width={600} height={450} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .5s ease', transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
          <span style={{ position: 'absolute', top: 10, left: 10, background: 'rgba(28,28,30,.7)', backdropFilter: 'blur(6px)', color: '#fff', fontSize: 10, fontWeight: 600, padding: '4px 10px', borderRadius: 20, letterSpacing: '0.5px' }}>
            {product.badge}
          </span>
          {product.newBadge && (
            <span style={{ position: 'absolute', top: 10, right: 10, background: '#2D6A4F', color: '#fff', fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', padding: '4px 9px', borderRadius: 4 }}>
              {product.newBadge}
            </span>
          )}
        </div>
        <div style={{ padding: '18px 18px 20px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#8E8E93', marginBottom: 5 }}>{product.brand}</div>
          <h3 style={{ fontSize: 15, fontWeight: 600, color: '#1C1C1E', lineHeight: 1.3, marginBottom: 8 }}>{product.name}</h3>
          <p style={{ fontSize: 12, color: '#8E8E93', lineHeight: 1.6, fontWeight: 300, marginBottom: 14 }}>{product.desc}</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid #E5E2DC' }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#E8620A', textTransform: 'uppercase', letterSpacing: '0.8px' }}>{ui.catalog.price}</span>
            <div style={{ width: 30, height: 30, background: hovered ? '#E8620A' : '#EDE8E0', color: hovered ? '#fff' : '#1C1C1E', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, transition: 'all .2s' }} aria-hidden="true">→</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Catalog() {
  const { ui, products } = useSite()
  const t = ui.catalog
  const categories = Object.entries(t.filters).map(([id, label]) => ({ id, label }))
  const [activeCat, setActiveCat] = useState('all')
  const filtered = activeCat === 'all' ? products : products.filter(p => p.cat === activeCat)

  return (
    <section id="catalog" className="section-padding" aria-labelledby="catalog-title">
      <div className="catalog-header">
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#E8620A', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <span style={{ width: 24, height: 2, background: '#E8620A', display: 'inline-block' }}></span>
            {t.label}
          </div>
          <h2 id="catalog-title" className="text-fluid-h2" style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 800, letterSpacing: '-1.5px', color: '#1C1C1E', lineHeight: 1.05 }}>
            {t.title1}<br/>{t.title2}
          </h2>
        </div>
        <a href="#contact"
          style={{ background: '#E8620A', color: '#fff', padding: '15px 32px', borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: 'none', transition: 'all .25s', alignSelf: 'flex-end', display: 'inline-flex', alignItems: 'center' }}
          onMouseEnter={e => { e.currentTarget.style.background='#FF8040'; e.currentTarget.style.transform='translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.background='#E8620A'; e.currentTarget.style.transform='translateY(0)' }}
        >{t.cta}</a>
      </div>

      <div role="group" aria-label={t.filterAria} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 48 }}>
        {categories.map(cat => (
          <button key={cat.id} type="button" aria-pressed={activeCat === cat.id} onClick={() => setActiveCat(cat.id)}
            style={{
              padding: '9px 20px', borderRadius: 100, fontSize: 13, fontWeight: 500,
              border: `1.5px solid ${activeCat === cat.id ? '#E8620A' : '#E5E2DC'}`,
              background: activeCat === cat.id ? '#E8620A' : 'transparent',
              color: activeCat === cat.id ? '#fff' : '#3A3A3C',
              cursor: 'pointer', transition: 'all .2s', fontFamily: "'Geologica', sans-serif",
            }}
          >{cat.label}</button>
        ))}
      </div>

      <div className="grid-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
