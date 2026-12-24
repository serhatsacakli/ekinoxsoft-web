import { localize } from '../language'
import { ArrowDown, ArrowUpRight, Bot, Boxes, Factory, FolderKanban, LayoutDashboard } from 'lucide-react'
import { Link } from 'react-router-dom'

const siteIdentity = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://2123coreware.com/#organization',
      name: '21/23 Coreware',
      url: 'https://2123coreware.com/',
      logo: 'https://2123coreware.com/coreware-logo.svg',
    },
    {
      '@type': 'WebSite',
      name: '21/23 Coreware',
      url: 'https://2123coreware.com/',
      inLanguage: ['tr', 'en'],
      publisher: { '@id': 'https://2123coreware.com/#organization' },
    },
  ],
}

const solutions = [
  { path: '/erp', icon: Boxes, title: localize("ERP Çözümleri", "ERP Solutions"), description: localize("Stok ve sipariş takibini tek yerden yapın. Depoda ne kaldığını ve ne zaman alım yapmanız gerektiğini görün.", "See what is in stock, which orders are pending and when to reorder.") },
  { path: '/production', icon: Factory, title: localize("Üretim Yönetimi", "Production Management"), description: localize("Üretim takip programıyla iş emirlerini planlayın, hangi siparişin hangi aşamada olduğunu görün.", "Plan production, manage work orders and track progress.") },
  { path: '/projects', icon: FolderKanban, title: localize("Proje Yönetimi", "Project Management"), description: localize("Görevleri ekiplerinize dağıtın, teslim tarihlerini ve proje ilerlemesini izleyin.", "Assign work to your team and keep track of deadlines and project progress.") },
  { path: '/ai', icon: Bot, title: localize('Coreware AI', 'Coreware AI'), description: localize('Şirketinizin verilerine ve iş süreçlerine uyarlanabilecek kurumsal yapay zekâ asistanı konseptini keşfedin.', 'Explore an enterprise AI assistant concept tailored to your business data and workflows.') },
]

export default function Home() {
  return (
    <>
      <script type="application/ld+json">{JSON.stringify(siteIdentity)}</script>
      <section className="core-hero">
        <div className="container core-hero-inner">
          <div>
            <h1>{localize("İşinizin tamamı ", "Bring your business ")}<em>{localize("tek merkezde.", "together.")}</em></h1>
            <p>{localize("ERP, üretim, proje yönetimi ve kurumsal yapay zekâ çözümlerimizle iş süreçlerinizi bir araya getirin.", "Bring your teams and workflows together with ERP, production, project management and enterprise AI solutions.")}</p>
            <div className="core-actions">
              <a className="button core-primary" href="#cozumler">{localize("Çözümleri keşfedin", "Explore solutions")} <ArrowDown size={17} /></a>
              <Link className="button core-secondary" to="/contact">{localize("Demo talep edin", "Request a demo")} <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <figure className="core-preview">
            <figcaption><LayoutDashboard size={19} aria-hidden="true" /><strong>{localize("Operasyon panosu", "Operations dashboard")}</strong><span>{localize("Örnek görünüm", "Sample view")}</span></figcaption>
            <div className="core-preview-body">
              <div className="core-chart">
                <h2>{localize("Haftalık üretim", "Weekly production")}</h2>
                <div className="core-bars" aria-hidden="true">
                  {[40, 63, 51, 75, 68, 88, 78].map((height) => <i key={height} style={{ height: height + '%' }} />)}
                </div>
                <div className="core-days" aria-hidden="true">
                  <span>{localize("Pzt", "Mon")}</span><span>{localize("Sal", "Tue")}</span><span>{localize("Çar", "Wed")}</span><span>{localize("Per", "Thu")}</span><span>{localize("Cum", "Fri")}</span><span>{localize("Cmt", "Sat")}</span><span>{localize("Paz", "Sun")}</span>
                </div>
              </div>
              {solutions.filter(({ path }) => path !== '/ai').map(({ icon: Icon, title }) => (
                <div className="core-preview-row" key={title}><Icon size={17} aria-hidden="true" />{title}</div>
              ))}
            </div>
          </figure>
        </div>
      </section>

      <section className="container core-solutions" id="cozumler">
        <h2>{localize("İş yazılımlarımız", "Business software")}</h2>
        <div className="core-grid">
          {solutions.map(({ icon: Icon, path, title, description }) => (
            <Link className="core-card" key={path} to={path}>
              <div><span><Icon size={24} aria-hidden="true" /></span><ArrowUpRight size={20} aria-hidden="true" /></div>
              <h3>{title}</h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container core-demo">
        <div>
          <h2>{localize("Çözümleri işiniz üzerinden değerlendirelim.", "See how the tools fit your business.")}</h2>
          <p>{localize("İhtiyaçlarınızı paylaşın, size uygun çözümü birlikte belirleyelim.", "Tell us what you need and we can explore the right setup together.")}</p>
        </div>
        <Link className="button core-primary" to="/contact">{localize("Demo talep edin", "Request a demo")} <ArrowUpRight size={17} /></Link>
      </section>
    </>
  )
}
