import { useEffect, useState } from 'react'
import { useSite } from '../i18n/context'
import { alternatesFor } from '../i18n/index'

function LangLinks({ alternates, current, onClick }) {
  return alternates.map((a) => (
    <a key={a.locale.code} href={a.path} hrefLang={a.locale.lang} lang={a.locale.lang} aria-current={a.locale.code === current ? 'true' : undefined} onClick={onClick}>
      {a.locale.name}
    </a>
  ))
}

export default function Navbar() {
  const { ui, locale, hubPath, homeAnchor, homePath, route } = useSite()
  const t = ui.nav
  // Абсолютные ссылки: работают и на главной, и на страницах категорий.
  const NAV_LINKS = [[homeAnchor('catalog'), t.catalog], [hubPath, t.categories], [homeAnchor('about'), t.about], [homeAnchor('partners'), t.partners], ['#contact', t.contact]]
  // На 404 переключатель ведёт на главные страницы языковых версий.
  const alternates = alternatesFor(route?.key || 'home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav
        aria-label={t.mainMenu}
        className={`nav-container ${scrolled ? 'scrolled' : ''}`}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'all .3s',
          background: scrolled ? 'rgba(247,245,242,.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid #E5E2DC' : 'none',
        }}
      >
        <a href={homePath} aria-label={`Legend Stroy — ${t.home}`} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <img src="/logo.webp" alt={t.logoAlt} width={163} height={42} style={{ height: 42, width: 'auto', display: 'block' }} />
        </a>

        <ul className="nav-links" style={{ display: 'flex', gap: 36, listStyle: 'none' }}>
          {NAV_LINKS.map(([href, label]) => (
            <li key={href}>
              <a href={href} style={{ textDecoration: 'none', color: '#3A3A3C', fontSize: 13, fontWeight: 500, letterSpacing: '0.3px', transition: 'color .2s' }}
                onMouseEnter={e => e.target.style.color='#E8620A'}
                onMouseLeave={e => e.target.style.color='#3A3A3C'}
              >{label}</a>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <details className="lang-switch hide-mobile">
            <summary aria-label={t.language}>{locale.label} ▾</summary>
            <ul>
              {alternates.map((a) => (
                <li key={a.locale.code}><LangLinks alternates={[a]} current={locale.code} /></li>
              ))}
            </ul>
          </details>
          <a href="tel:+998913034777" className="nav-phone" style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E', textDecoration: 'none', borderBottom: '1.5px solid #E8620A', paddingBottom: 1 }}>
            +998 (91) 303-47-77
          </a>
          <a href="#contact"
            style={{ background: '#E8620A', color: '#fff', padding: '10px 22px', borderRadius: 8, fontSize: 12, fontWeight: 600, letterSpacing: '0.3px', textDecoration: 'none', whiteSpace: 'nowrap', transition: 'all .2s' }}
            onMouseEnter={e => { e.target.style.background='#FF8040'; e.target.style.transform='translateY(-1px)' }}
            onMouseLeave={e => { e.target.style.background='#E8620A'; e.target.style.transform='translateY(0)' }}
          >
            {t.write}
          </a>
          <button className="hamburger" onClick={() => setMenuOpen(true)} aria-label={t.openMenu} aria-expanded={menuOpen}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={closeMenu} aria-label={t.closeMenu}>✕</button>
        {NAV_LINKS.map(([href, label]) => (
          <a key={href} href={href} onClick={closeMenu}>{label}</a>
        ))}
        <a href="tel:+998913034777" style={{ fontSize: 16, fontFamily: 'Geologica', letterSpacing: 0, fontWeight: 600, color: '#E8620A' }}>
          +998 (91) 303-47-77
        </a>
        <nav className="mobile-langs" aria-label={t.language}>
          <LangLinks alternates={alternates} current={locale.code} onClick={closeMenu} />
        </nav>
      </div>
    </>
  )
}
