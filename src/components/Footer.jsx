import { categoryPages } from '../data/categories'

export default function Footer() {
  return (
    <>
      <footer className="footer-grid">
        <div>
          <a href="/" aria-label="Legend Stroy — на главную" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src="/logo-white.webp" alt="Legend Stroy" width={163} height={42} loading="lazy" decoding="async" style={{ height: 42, width: 'auto', display: 'block' }} />
          </a>
          <p style={{ marginTop: 14, fontSize: 13, color: 'rgba(255,255,255,.3)', lineHeight: 1.8, maxWidth: 260 }}>
            Широкий ассортимент строительных материалов с доставкой на объект. Работаем с 2016 года.
          </p>
        </div>

        {[
          { title: 'Навигация', links: [['/#catalog','Каталог'],['/#about','О компании'],['/#partners','Партнёры'],['#contact','Контакты']] },
          { title: 'Категории', links: categoryPages.map(c => [`/${c.slug}`, c.breadcrumb]) },
          { title: 'Контакты', links: [['tel:+998913034777','+998 (91) 303-47-77'],['mailto:linad-nukus@mail.ru','linad-nukus@mail.ru'],[null,"г. Нукус, ул. 60-летия Каракалпакстана, 17/1"],[null,'Пн–Вс: 09:00 — 18:00']] },
        ].map(col => (
          <div key={col.title}>
            <p style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'rgba(255,255,255,.25)', marginBottom: 18 }}>{col.title}</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {col.links.map(([href, label]) => (
                <li key={label}>
                  {href === null ? (
                    <span style={{ fontSize: 13, color: 'rgba(255,255,255,.45)' }}>{label}</span>
                  ) : (
                  <a href={href} style={{ textDecoration: 'none', fontSize: 13, color: 'rgba(255,255,255,.45)', transition: 'color .2s' }}
                    onMouseEnter={e => e.target.style.color='#E8620A'}
                    onMouseLeave={e => e.target.style.color='rgba(255,255,255,.45)'}
                  >{label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </footer>
      <div className="footer-bottom">
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,.2)' }}>© 2025 <em style={{ color: '#E8620A', fontStyle: 'normal' }}>Legend Stroy</em>. Все права защищены.</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,.2)' }}>Строительные материалы — Нукус</p>
      </div>
    </>
  )
}
