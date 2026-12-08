// Оранжевая надпись над заголовком секции — тот же стиль, что на главной.
export default function SectionLabel({ children, light = false, style }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#E8620A', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, ...style }}>
      <span aria-hidden="true" style={{ width: 24, height: 2, background: '#E8620A', display: 'inline-block', opacity: light ? 0.9 : 1 }}></span>
      {children}
    </div>
  )
}
