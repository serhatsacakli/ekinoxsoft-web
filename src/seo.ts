import { localize } from './language'

export const origin = 'https://2123coreware.com'

export const pages = {
  '/': localize(
    ['ERP, Üretim, Proje Yönetimi ve Kurumsal Yapay Zekâ', 'Stok, sipariş, satın alma, üretim ve proje takibini 21/23 Coreware ile tek yerde yönetin. Yazılım paketlerini karşılaştırın ve kurumsal yapay zekâ konseptimizi keşfedin.'],
    ['ERP, Production, Project Management and Enterprise AI', 'Manage inventory, orders, purchasing, production and projects in one place with 21/23 Coreware. Compare software plans and explore our enterprise AI concept.'],
  ),
  '/erp': localize(
    ['ERP ve Stok Takip Programı', 'Depodaki ürün miktarını, müşteri siparişlerini ve satın alma ihtiyaçlarını tek ekrandan takip edin. ERP’nin günlük işlerde nasıl kullanıldığını inceleyin.'],
    ['ERP Software for Inventory and Order Tracking', 'Track stock levels, customer orders and purchasing needs in one system. See how warehouse, sales and purchasing teams work from the same records.'],
  ),
  '/ai': localize(
    ['Coreware AI | İşinizle Entegre Yapay Zekâ Asistanınız', 'Şirketinize özel yapay zekâ asistanı konseptini, doküman analizi, ERP ve CRM entegrasyonu, otomasyon ve güvenli erişim seçenekleriyle keşfedin.'],
    ['Coreware AI | Your AI Assistant, Integrated with Your Business', 'Explore a tailored enterprise AI assistant concept for business knowledge, document analysis, ERP and CRM integrations, automation and controlled access.'],
  ),
  '/production': localize(
    ['Üretim Takip Programı ve İş Emri Planlama', 'Atölye ve fabrikalar için üretim programıyla hammadde ihtiyacını planlayın, iş emirlerini ve tamamlanan ürünleri takip edin.'],
    ['Production Planning and Work Order Software', 'Plan material needs, assign work orders and track completed units against delivery dates. See how your team can adjust the production schedule.'],
  ),
  '/projects': localize(
    ['Proje Yönetimi ve Görev Takip Yazılımı', 'Projeleri görevlere ayırın, sorumluları belirleyin ve teslim tarihlerini takip edin. Bir mağaza açılışı örneğiyle proje yönetimini keşfedin.'],
    ['Project Management and Task Tracking Software', 'Assign tasks, set deadlines and track project progress. See how a team coordinates a store opening and adjusts its schedule when work falls behind.'],
  ),
  '/pricing': localize(
    ['ERP ve İş Yazılımları Paketleri', 'Basic, Plus, Pro ve Extreme paketlerinin aylık örnek fiyatlarını, kullanıcı sınırlarını ve stok, üretim ve proje yönetimi modüllerini karşılaştırın.'],
    ['ERP Software Plans and Pricing', 'Compare sample monthly prices, user limits and included inventory, production and project management features across Basic, Plus, Pro and Extreme.'],
  ),
  '/about': localize(
    ['Hakkımızda', '21/23 Coreware’in satış, depo ve üretim ekiplerinin aynı bilgilerle çalışmasına yardımcı olan ERP ve proje yönetimi yazılımlarını tanıyın.'],
    ['About Us', 'Discover how 21/23 Coreware builds business software that helps sales, warehouse and production teams work from shared records and manage projects.'],
  ),
  '/contact': localize(
    ['İletişim ve Yazılım Demosu', 'ERP, üretim planlama, proje yönetimi ve yapay zekâ ihtiyaçlarınız için 21/23 Coreware demo talep formunu önizleyin.'],
    ['Contact and Software Demo', 'Preview the 21/23 Coreware demo request form for your ERP, production planning, project management and enterprise AI needs.'],
  ),
}

export function pageUrl(path: string, lang: string) {
  return origin + (lang === 'en' ? '/en' : '') + path
}
