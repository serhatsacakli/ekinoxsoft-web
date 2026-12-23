import { usePageLocation } from '../usePageLocation'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { demoLabel, language, localize, siteLinks } from '../language'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const { pathname, search, hash } = usePageLocation()
  const alternateLanguage = localize('en', 'tr')
  const alternatePath = (language === 'en' ? '' : '/en') + pathname + search + hash

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <img src="/coreware-logo.svg" alt="21/23 Coreware" className="coreware-logo" />
        </Link>
        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? localize('Menüyü kapat', 'Close menu') : localize('Menüyü aç', 'Open menu')}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav id="site-navigation" aria-label={localize('Ana menü', 'Main navigation')} className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          {siteLinks.map(({ path, label }) => (
            <NavLink key={path} to={path} end={path === '/'} onClick={closeMenu}>{label}</NavLink>
          ))}
          <Link to="/contact" className="nav-cta" onClick={closeMenu}>
            {demoLabel} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>
        <a className="language-link" href={alternatePath} hrefLang={alternateLanguage} lang={alternateLanguage} aria-label={localize('View in English', 'Türkçe görüntüle')}>
          {alternateLanguage.toUpperCase()}
        </a>
      </div>
    </header>
  )
}
