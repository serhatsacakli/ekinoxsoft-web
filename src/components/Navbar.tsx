import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            <svg viewBox="0 0 48 48" fill="none">
              <path
                d="M24 3.5 43 14.5v19L24 44.5 5 33.5v-19L24 3.5Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M24 11v26m-11-19.5 22 13m0-13-22 13"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="brand-name">
            ekinox<span>soft</span>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <NavLink to="/" onClick={closeMenu}>Ana Sayfa</NavLink>
          <NavLink to="/erp" onClick={closeMenu}>ERP Çözümleri</NavLink>
          <NavLink to="/production" onClick={closeMenu}>Üretim Yönetimi</NavLink>
          <NavLink to="/projects" onClick={closeMenu}>Proje Yönetimi</NavLink>
          <NavLink to="/pricing" onClick={closeMenu}>Fiyatlandırma</NavLink>
          <NavLink to="/about" onClick={closeMenu}>Hakkımızda</NavLink>
          <Link to="/contact" className="nav-cta" onClick={closeMenu}>
            Demo Talep Et <ArrowUpRight size={16} />
          </Link>
        </nav>
      </div>
    </header>
  )
}