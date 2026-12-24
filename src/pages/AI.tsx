import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Bot, Building2, ClipboardList, Cloud, Database, FileSearch, GitBranch, LayoutDashboard, LockKeyhole, Mail, Workflow } from 'lucide-react'
import { localize } from '../language'

const capabilities = [
  { icon: Bot, title: localize('Kurumsal asistan', 'Enterprise assistant'), description: localize('Şirketinizin bilgi ve süreçlerine göre uyarlanabilen tek bir asistan.', 'A single assistant tailored to your company’s knowledge and workflows.') },
  { icon: Database, title: localize('ERP ve CRM entegrasyonu', 'ERP and CRM integration'), description: localize('Mevcut sistemlerle izinli veri bağlantıları tasarlayın.', 'Design authorized connections to existing business systems.') },
  { icon: FileSearch, title: localize('Akıllı doküman analizi', 'Document analysis'), description: localize('PDF, Excel ve Word belgelerinde arama ve özetleme senaryoları.', 'Search and summarize information in PDF, Excel and Word documents.') },
  { icon: Workflow, title: localize('İş süreçleri otomasyonu', 'Workflow automation'), description: localize('Tekrarlayan görevleri, insan onayıyla yürütülebilecek akışlara dönüştürün.', 'Turn repetitive tasks into workflows with human approval where needed.') },
  { icon: Building2, title: localize('Üretim ve operasyon analizi', 'Production and operations'), description: localize('Kapasite, stok ve teslimat risklerini değerlendirmeye yönelik senaryolar.', 'Explore scenarios for capacity, inventory and delivery risk analysis.') },
  { icon: LayoutDashboard, title: localize('Yönetici raporları', 'Executive reporting'), description: localize('Karar vericiler için özetler ve performans göstergeleri.', 'Explore summaries and performance indicators for decision makers.') },
  { icon: ClipboardList, title: localize('Kurumsal bilgi yönetimi', 'Business knowledge'), description: localize('Prosedür, politika ve ekip bilgisini ortak bir arama deneyiminde toplayın.', 'Bring procedures, policies and team knowledge into a unified search experience.') },
  { icon: Mail, title: localize('E-posta ve takvim', 'Email and calendar'), description: localize('İzinli e-posta özetleri, toplantı hazırlığı ve görev takibi.', 'Explore authorized email summaries, meeting preparation and task tracking.') },
  { icon: LockKeyhole, title: localize('Rol bazlı yetkilendirme', 'Role-based access'), description: localize('Kullanıcı, departman ve veri kaynağı bazında erişim kuralları planlayın.', 'Plan access rules by user, department and data source.') },
  { icon: Cloud, title: localize('Bulut veya şirket içi', 'Cloud or on-premises'), description: localize('Altyapı ve veri saklama gereksinimlerine göre dağıtım seçeneklerini değerlendirin.', 'Evaluate deployment options according to infrastructure and data requirements.') },
]

const scenarios = [
  {
    label: localize('Operasyon', 'Operations'),
    question: localize('Bu hafta hangi siparişlerde gecikme riski var?', 'Which orders are at risk of delay this week?'),
    answer: localize('Örnek verilerde iki riskli sipariş bulunuyor. Birinde malzeme, diğerinde kapasite planı gözden geçirilebilir.', 'The sample data shows two at-risk orders. Material availability and capacity could be reviewed.'),
    details: [
      localize('Sipariş A-104 · Malzeme eksikliği', 'Order A-104 · Material shortage'),
      localize('Sipariş A-108 · Kapasite kısıtı', 'Order A-108 · Capacity constraint'),
    ],
    source: localize('Örnek üretim ve stok kayıtları', 'Sample production and inventory records'),
  },
  {
    label: localize('Dokümanlar', 'Documents'),
    question: localize('Satın alma prosedüründe onay süreci nasıl?', 'How does approval work in the purchasing procedure?'),
    answer: localize('Temsili prosedüre göre talep departman sorumlusu tarafından incelenir, ardından satın alma ekibi teklifleri değerlendirir.', 'In the illustrative procedure, the department lead reviews the request before purchasing evaluates quotations.'),
    details: [
      localize('Adım 1 · Departman onayı', 'Step 1 · Department approval'),
      localize('Adım 2 · Teklif değerlendirmesi', 'Step 2 · Quotation review'),
    ],
    source: localize('Örnek satın alma prosedürü', 'Sample purchasing procedure'),
  },
  {
    label: localize('Yönetim', 'Management'),
    question: localize('Haftalık yönetim özetini göster.', 'Show the weekly management summary.'),
    answer: localize('Temsili haftalık raporda 12 açık görev ve 3 yaklaşan teslim tarihi görülüyor. Ekip bazında öncelikler belirlenebilir.', 'The illustrative weekly report shows 12 open tasks and 3 upcoming deadlines. Priorities could be assigned by team.'),
    details: [
      localize('12 · Açık görev', '12 · Open tasks'),
      localize('3 · Yaklaşan teslim tarihi', '3 · Upcoming deadlines'),
    ],
    source: localize('Örnek yönetim raporu', 'Sample management report'),
  },
]

export default function AI() {
  const [active, setActive] = useState(0)
  const scenario = scenarios[active]

  return (
    <div className="ai-page">
      <section className="ai-hero">
        <div className="container ai-hero-inner">
          <div className="ai-intro">
            <p className="ai-name">Coreware AI</p>
            <h1>{localize("İşinizle Entegre Yapay Zekâ Asistanınız", "Your AI Assistant, Integrated with Your Business")}</h1>
            <p className="ai-tagline">{localize("İşiniz. Verileriniz. Yapay zekânız.", "Your Business. Your Data. Your AI.")}</p>
            <p>{localize('Şirketinizin bilgi birikimi, verileri ve iş süreçleriyle entegre çalışabilecek, özelleştirilebilir bir yapay zekâ asistanı tasarlıyoruz. Mevcut yazılımlarınızla veya bağımsız olarak değerlendirilebilir.', 'We are designing a customizable AI assistant for your company’s knowledge, data and workflows. Explore it with your existing business systems or as a standalone solution.')}</p>
            <div className="ai-actions">
              <Link className="button ai-primary" to="/contact?service=ai">{localize('Demo talep edin', 'Request a demo')} <ArrowUpRight size={17} aria-hidden="true" /></Link>
              <Link className="button ai-secondary" to="/contact">{localize('İletişim', 'Contact us')}</Link>
            </div>
          </div>
          <div className="ai-chat">
            <div className="ai-chat-header">
              <span className="ai-chat-icon"><Bot size={24} aria-hidden="true" /></span>
              <div><strong>Coreware AI</strong><p>{localize('Etkileşimli konsept demosu', 'Interactive concept demo')}</p></div>
            </div>
            <div className="ai-chat-body" aria-live="polite" aria-atomic="true">
              <p className="ai-question">{scenario.question}</p>
              <div className="ai-answer">
                <span className="ai-avatar"><Bot size={19} aria-hidden="true" /></span>
                <div><p>{scenario.answer}</p>
                  <ul>{scenario.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  <small>{scenario.source}</small>
                </div>
              </div>
            </div>
            <div className="ai-chat-controls">
              <p>{localize('Örnek senaryo seçin', 'Choose a sample scenario')}</p>
              <div className="ai-scenarios">
                {scenarios.map(({ label }, index) => <button type="button" key={label} aria-pressed={active === index} onClick={() => setActive(index)}>{label}</button>)}
              </div>
              <small>{localize('Kurgusal örnekler · Canlı şirket verisi veya yapay zekâ bağlantısı yok.', 'Illustrative samples · No live business data or AI connection.')}</small>
            </div>
          </div>
        </div>
      </section>
      <section className="container ai-capabilities">
        <h2>{localize('Şirketinize göre şekillenen potansiyel yetenekler', 'Potential capabilities designed around your business')}</h2>
        <p>{localize('Geliştirme kapsamı, veri kaynakları, entegrasyon ve güvenlik gereksinimleri birlikte belirlenir. Aşağıdaki yetenekler hedeflenen kullanım alanlarıdır.', 'Development scope, data sources, integration and security requirements are defined together. These are intended use cases, not currently available features.')}</p>
        <div className="ai-cap-grid">
          {capabilities.map(({ icon: Icon, title, description }) => <article className="ai-cap-card" key={title}>
            <span><Icon size={23} aria-hidden="true" /></span>
            <h3>{title}</h3><p>{description}</p>
          </article>)}
        </div>
      </section>
      <section className="container ai-deployment">
        <GitBranch size={32} aria-hidden="true" />
        <div><h2>{localize('Mevcut sistemlerinize uyumlu bir yaklaşım', 'Designed around your existing systems')}</h2>
          <p>{localize('Coreware AI bağımsız bir çözüm olarak planlanıyor. ERP değiştirmenizi gerektirmeden, mevcut veriler ve yetkiler üzerinden entegrasyon seçenekleri değerlendirilebilir.', 'Coreware AI is planned as an independent solution. Integration options can be evaluated around existing data and permissions without requiring an ERP replacement.')}</p>
        </div>
        <Link className="button" to="/contact?service=ai">{localize('Projenizi konuşalım', 'Let’s discuss your project')} <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </div>
  )
}
