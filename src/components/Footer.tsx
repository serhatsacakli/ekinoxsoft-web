import { Link } from 'react-router-dom'
import { localize, siteLinks } from '../language'

const copyrightYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <Link to="/" className="brand">
          <img src="/coreware-logo.svg" alt="21/23 Coreware" className="coreware-logo" />
        </Link>
        <div className="footer-links">
          {siteLinks.map(({ path, label }) => <Link key={path} to={path}>{label}</Link>)}
          <Link to="/contact">{localize('İletişim', 'Contact')}</Link>
        </div>
      </div>
      <div className="container footer-bottom">
        © {copyrightYear} 21/23 Coreware. {localize('Tüm hakları saklıdır.', 'All rights reserved.')}
      </div>
    </footer>
  )
}
