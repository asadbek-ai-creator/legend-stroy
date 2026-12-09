import { useSite } from '../i18n/context'

export default function Footer() {
  const { ui, pages, homePath, homeAnchor, business } = useSite()
  const t = ui.footer
  return (
    <>
      <footer className="footer-grid">
        <div>
          <a href={homePath} aria-label={`Legend Stroy — ${ui.nav.home}`} style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
            <img src="/logo-white.webp" alt="Legend Stroy" width={163} height={42} loading="lazy" decoding="async" style={{ height: 42, width: 'auto', display: 'block' }} />
          </a>
          <p style={{ marginTop: 14, fontSize: 13, color: 'rgba(255,255,255,.3)', lineHeight: 1.8, maxWidth: 260 }}>
            {t.about}
          </p>
        </div>

        {[
          { title: t.nav, links: [[homeAnchor('catalog'), t.catalog], [homeAnchor('about'), t.aboutLink], [homeAnchor('partners'), t.partners], ['#contact', t.contacts]] },
          { title: t.categories, links: pages.map(c => [c.path, c.breadcrumb]) },
          { title: t.contacts, links: [[business.phoneHref, business.phoneDisplay], [`mailto:${business.email}`, business.email], [null, business.addressFull], [null, business.hours]] },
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
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,.2)' }}>© {business.foundingYear}–{__BUILD_YEAR__} <em style={{ color: '#E8620A', fontStyle: 'normal' }}>Legend Stroy</em>. {t.rights}</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,.2)' }}>{t.tagline}</p>
      </div>
    </>
  )
}
