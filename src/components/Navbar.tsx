import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <svg viewBox="0 0 48 48" fill="none">
                <path d="M24 3.5 43 14.5v19L24 44.5 5 33.5v-19L24 3.5Z" stroke="currentColor" strokeWidth="2"/>
                <path d="M24 11v26m-11-19.5 22 13m0-13-22 13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/>
              </svg>
            </span>
            <span className="brand-name">ekinox<span>soft</span></span>
          </Link>
          <p>Smarter Systems. Stronger Businesses.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Ana Sayfa</Link>
          <Link to="/erp">ERP Çözümleri</Link>
          <Link to="/production">Üretim Yönetimi</Link>
          <Link to="/projects">Proje Yönetimi</Link>
          <Link to="/pricing">Fiyatlandırma</Link>
          <Link to="/about">Hakkımızda</Link>
          <Link to="/contact">İletişim</Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} EkinoxSoft. Tüm hakları saklıdır.</span>
        <span>Designed for a smarter future.</span>
      </div>
    </footer>
  )
}