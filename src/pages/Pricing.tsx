import { demoLabel, language, localize } from '../language'
import { ArrowUpRight, Check, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'

const plans = [
  { name: 'Basic', price: 249, users: 3, audience: localize("Stok ve sipariş takibine başlayan ekipler.", "For teams getting started with stock and orders."), modules: [localize("Stok takibi", "Inventory tracking"), localize("Satış siparişleri", "Sales orders")] },
  { name: 'Plus', price: 449, users: 10, audience: localize("Satış ve satın almayı birlikte yöneten ekipler.", "For teams managing sales and purchasing together."), modules: [localize("Basic modülleri", "Basic modules"), localize("Satın alma takibi", "Purchase tracking"), localize("Temel raporlar", "Basic reports")] },
  { name: 'Pro', price: 549, users: 30, audience: localize("Üretim planlayan ve proje yürüten ekipler.", "For teams planning production and managing projects."), modules: [localize("Plus modülleri", "Plus modules"), localize("Üretim planlama ve iş emirleri", "Production planning and work orders"), localize("Proje ve görev yönetimi", "Project and task management")] },
  { name: 'Extreme', price: 2449, users: 100, audience: localize("Birden fazla depo ve büyük ekip yöneten işletmeler.", "For businesses with multiple warehouses and larger teams."), modules: [localize("Pro modülleri", "Pro modules"), localize("Çoklu depo yönetimi", "Multi-warehouse management"), localize("Gelişmiş raporlar ve kullanıcı yetkileri", "Advanced reports and user permissions")] },
]

const numberFormat = new Intl.NumberFormat(language)

export default function Pricing() {
  return (
    <section className="section-padding container detail-page">
      <h1>{localize("Paketler", "Plans")}</h1>
      <p>{localize("Ekibinizin büyüklüğüne ve takip etmek istediğiniz işlere göre planları karşılaştırın.", "Compare plans by team size and the work you want to manage.")}</p>
      <p className="pricing-disclosure" id="pricing-disclosure">{localize("Aylık fiyatlar ve plan kapsamları örnek amaçlıdır.", "Monthly prices and plan features are illustrative.")}</p>

      <div className="plan-grid" aria-describedby="pricing-disclosure">
        {plans.map(({ name, price, users, audience, modules }) => (
          <article className="plan-card" key={name}>
            <h2>{name}</h2>
            <p className="plan-audience">{audience}</p>
            <p className="plan-price"><strong>{numberFormat.format(price)} USD</strong><span>{localize(" / ay", " / month")}</span></p>
            <p className="plan-users"><UsersRound size={18} aria-hidden="true" /> {localize(users + ' kullanıcıya kadar', 'Up to ' + users + ' users')}</p>
            <h3>{localize("Dahil olan modüller", "Included modules")}</h3>
            <ul>
              {modules.map((module) => <li key={module}><Check size={16} aria-hidden="true" />{module}</li>)}
            </ul>
            <Link className="button" to={'/contact?plan=' + name} aria-label={localize(name + ' planı için demo talep edin', 'Request a demo for the ' + name + ' plan')}>
              {demoLabel} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
