import { useSite } from '../i18n/context'
import SectionLabel from './SectionLabel'

export default function CategoryCards({ ids, id, label, title, intro, background = '#F7F5F2' }) {
  const { pageById, ui } = useSite()
  const headingId = id ? `${id}-title` : undefined
  return (
    <section id={id} className="section-padding" style={{ background }} aria-labelledby={headingId}>
      <div style={{ marginBottom: 40, maxWidth: 720 }}>
        <SectionLabel>{label}</SectionLabel>
        <h2 id={headingId} className="text-fluid-h2" style={{ fontFamily: "'Unbounded', sans-serif", fontWeight: 800, letterSpacing: '-1.5px', color: '#1C1C1E', lineHeight: 1.05, textTransform: 'uppercase' }}>
          {title}
        </h2>
        {intro && <p style={{ fontSize: 15, color: '#8E8E93', lineHeight: 1.8, fontWeight: 300, marginTop: 16 }}>{intro}</p>}
      </div>
      <div className={ids.length === 4 ? 'grid-4' : 'grid-3'}>
        {ids.map((pid) => {
          const c = pageById[pid]
          return (
            <a key={pid} href={c.path} className="cat-card">
              <div className="cat-card-img">
                <img src={c.cardImg} alt={c.heroAlt} width={600} height={375} loading="lazy" decoding="async" />
              </div>
              <div style={{ padding: '20px 22px 22px' }}>
                <h3 style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 17, fontWeight: 700, color: '#1C1C1E', letterSpacing: '-0.3px', marginBottom: 8 }}>
                  {c.breadcrumb}
                </h3>
                <p style={{ fontSize: 13, color: '#8E8E93', lineHeight: 1.6, marginBottom: 16 }}>{c.cardText}</p>
                <span className="cat-card-more">{ui.category.more} <span aria-hidden="true">→</span></span>
              </div>
            </a>
          )
        })}
      </div>
    </section>
  )
}
