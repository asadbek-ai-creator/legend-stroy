import { useSite } from '../i18n/context'

export default function FeaturesStrip() {
  const features = useSite().ui.features
  return (
    <div className="feature-strip">
      {features.map((f, i) => (
        <div key={i} className="feature-card"
          onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,.03)'}
          onMouseLeave={e => e.currentTarget.style.background='transparent'}
        >
          <div style={{ fontFamily: "'Unbounded', sans-serif", fontSize: 28, fontWeight: 700, color: '#E8620A', marginBottom: 8 }}>{f.num}</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 5 }}>{f.title}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,.4)', lineHeight: 1.6 }}>{f.desc}</div>
        </div>
      ))}
    </div>
  )
}
