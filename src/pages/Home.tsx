import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Factory,
  FolderKanban,
  Menu,
  X,
  ShieldCheck,
  Zap,
  BarChart3,
  CheckCircle2,
  Globe2,
  Layers3,
  Workflow,
} from 'lucide-react'
import '../App.css'

const solutions = [
  {
    number: '01',
    icon: Boxes,
    title: 'ERP Solutions',
    description:
      'İşletmenizin tüm süreçlerini tek merkezden yönetin. Finans, stok, satın alma ve operasyon süreçlerini bir araya getirin.',
    tags: ['Business Management', 'Integration'],
  },
  {
    number: '02',
    icon: Factory,
    title: 'Production Management',
    description:
      'Üretim planlama, iş emirleri, operasyon takibi ve kaynak yönetimiyle üretim süreçlerinizi kontrol altına alın.',
    tags: ['Manufacturing', 'Planning'],
  },
  {
    number: '03',
    icon: FolderKanban,
    title: 'Project Management',
    description:
      'Projelerinizi, ekiplerinizi, görevlerinizi ve teslim tarihlerinizi tek bir platform üzerinden takip edin.',
    tags: ['Project Tracking', 'Collaboration'],
  },
]

function Logo() {
  return (
    <a href="#home" className="brand" aria-label="EkinoxSoft ana sayfa">
      <span className="brand-mark">
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M24 3.5 43 14.5v19L24 44.5 5 33.5v-19L24 3.5Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="m24 11 11 6.5v13L24 37l-11-6.5v-13L24 11Z"
            fill="currentColor"
            opacity=".18"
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
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formMessage, setFormMessage] = useState('')

  const closeMenu = () => setMenuOpen(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFormMessage(
      'Form arayüzü hazır! Gerçek e-posta gönderimini sonraki aşamada bağlayacağız.',
    )
  }

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="container nav-inner">
          <Logo />

          <button
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            <a href="#home" onClick={closeMenu}>Ana Sayfa</a>
            <a href="#solutions" onClick={closeMenu}>Çözümler</a>
            <a href="#about" onClick={closeMenu}>Hakkımızda</a>
            <a href="#pricing" onClick={closeMenu}>Fiyatlandırma</a>
            <a href="#contact" className="nav-cta" onClick={closeMenu}>
              Demo Talep Et <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid-pattern" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" />
                BUSINESS SOFTWARE SOLUTIONS
              </div>

              <h1>
                İşinizi geleceğe
                <br />
                <span>taşıyan teknoloji.</span>
              </h1>

              <p className="hero-description">
                İşletmeler için akıllı yönetim sistemleri, güçlü üretim
                çözümleri ve sürdürülebilir büyüme sağlayan yeni nesil
                yazılımlar geliştiriyoruz.
              </p>

              <div className="hero-actions">
                <a href="#solutions" className="button button-primary">
                  Çözümlerimizi Keşfedin <ArrowRight size={18} />
                </a>
                <a href="#about" className="button button-secondary">
                  Bizi Tanıyın
                </a>
              </div>

              <div className="hero-note">
                <ShieldCheck size={17} />
                <span>Güvenilir teknoloji. Akıllı iş süreçleri.</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-glow" />
              <div className="dashboard-window">
                <div className="dashboard-top">
                  <div className="window-dots">
                    <i /><i /><i />
                  </div>
                  <span>EkinoxSoft PLATFORM</span>
                  <span className="live-status">
                    <i /> SYSTEM ONLINE
                  </span>
                </div>

                <div className="dashboard-body">
                  <div className="dashboard-sidebar">
                    <div className="sidebar-logo"><Layers3 size={19} /></div>
                    <div className="sidebar-line active" />
                    <div className="sidebar-line" />
                    <div className="sidebar-line" />
                    <div className="sidebar-line" />
                  </div>

                  <div className="dashboard-main">
                    <div className="dashboard-heading">
                      <div>
                        <span>OVERVIEW</span>
                        <h3>Business Dashboard</h3>
                      </div>
                      <div className="avatar">E</div>
                    </div>

                    <div className="metric-grid">
                      <div className="metric-card">
                        <span>OPERATIONS</span>
                        <strong>Unified</strong>
                        <small><CheckCircle2 size={13} /> Integrated</small>
                      </div>
                      <div className="metric-card">
                        <span>WORKFLOW</span>
                        <strong>Optimized</strong>
                        <small><Zap size={13} /> Connected</small>
                      </div>
                    </div>

                    <div className="chart-card">
                      <div className="chart-heading">
                        <span>BUSINESS PERFORMANCE</span>
                        <BarChart3 size={17} />
                      </div>
                      <div className="chart-bars">
                        {[35, 53, 42, 72, 58, 85, 65, 96, 76, 88, 68, 100].map(
                          (height, index) => (
                            <div className="chart-bar" key={index}>
                              <i style={{ height: `${height}%` }} />
                            </div>
                          ),
                        )}
                      </div>
                      <div className="chart-labels">
                        <span>JAN</span><span>MAR</span><span>MAY</span>
                        <span>JUL</span><span>SEP</span><span>DEC</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="floating-card floating-top">
                <span className="floating-icon"><Workflow size={19} /></span>
                <div><strong>Connected Systems</strong><small>One intelligent platform</small></div>
              </div>

              <div className="floating-card floating-bottom">
                <span className="floating-icon"><Globe2 size={19} /></span>
                <div><strong>Ready to Scale</strong><small>Built for growth</small></div>
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>SMARTER SYSTEMS.</span>
            <span className="hero-bottom-line" />
            <span>STRONGER BUSINESSES.</span>
          </div>
        </section>

        <section className="solutions-section section-padding" id="solutions">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">
                  <span className="eyebrow-dot" /> OUR SOLUTIONS
                </div>
                <h2>
                  İşletmenizin her aşaması
                  <br />için <span>akıllı çözümler.</span>
                </h2>
              </div>
              <p>
                Karmaşık iş süreçlerini sadeleştiren, verimliliği artıran ve
                işletmenizi geleceğe hazırlayan yazılım çözümleri.
              </p>
            </div>

            <div className="solution-grid">
              {solutions.map((solution) => {
                const Icon = solution.icon
                return (
                  <article className="solution-card" key={solution.number}>
                    <div className="solution-card-top">
                      <span className="solution-number">{solution.number}</span>
                      <span className="solution-icon"><Icon size={25} /></span>
                    </div>
                    <h3>{solution.title}</h3>
                    <p>{solution.description}</p>
                    <div className="solution-tags">
                      {solution.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <a href="#contact" className="solution-link">
                      Detaylı Bilgi <ArrowUpRight size={17} />
                    </a>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section className="about-section section-padding" id="about">
          <div className="container about-layout">
            <div className="about-visual">
              <div className="about-orbit orbit-one" />
              <div className="about-orbit orbit-two" />
              <div className="about-center-mark">
                <Logo />
              </div>
              <div className="orbit-label orbit-label-one">TECHNOLOGY</div>
              <div className="orbit-label orbit-label-two">INNOVATION</div>
              <div className="orbit-label orbit-label-three">EFFICIENCY</div>
            </div>

            <div className="about-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> ABOUT EkinoxSoft
              </div>
              <h2>
                Teknolojiyle
                <br />daha <span>güçlü yarınlar.</span>
              </h2>
              <p>
                EkinoxSoft olarak işletmelerin dijital dönüşüm yolculuğunu
                kolaylaştıran, ölçeklenebilir ve sürdürülebilir yazılım
                çözümleri geliştirmeyi hedefliyoruz.
              </p>
              <p>
                Amacımız yalnızca yazılım üretmek değil; işletmelerin
                çalışma biçimini iyileştiren, veriye dayalı kararları
                destekleyen ve büyümeyi kolaylaştıran sistemler kurmak.
              </p>
              <a href="#contact" className="text-link">
                Birlikte çalışalım <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>

        <section className="benefits-section">
          <div className="container benefits-grid">
            <div className="benefit">
              <Layers3 size={24} />
              <div><strong>Entegre Yapı</strong><span>Birbiriyle konuşan sistemler</span></div>
            </div>
            <div className="benefit">
              <Zap size={24} />
              <div><strong>Akıllı Süreçler</strong><span>Daha verimli operasyonlar</span></div>
            </div>
            <div className="benefit">
              <ShieldCheck size={24} />
              <div><strong>Güvenilir Mimari</strong><span>Sağlam teknoloji temeli</span></div>
            </div>
            <div className="benefit">
              <Globe2 size={24} />
              <div><strong>Ölçeklenebilirlik</strong><span>Büyümeye hazır altyapı</span></div>
            </div>
          </div>
        </section>

        <section className="pricing-section section-padding" id="pricing">
          <div className="container pricing-content">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> FLEXIBLE SOLUTIONS
            </div>
            <h2>
              İşletmenize uygun
              <br /><span>çözümü birlikte belirleyelim.</span>
            </h2>
            <p>
              Her işletmenin ihtiyaçları farklıdır. Size en uygun yazılım
              çözümünü ve lisans modelini birlikte değerlendirelim.
            </p>
            <a href="#contact" className="button button-primary">
              Fiyat Teklifi Alın <ArrowRight size={18} />
            </a>
            <span className="pricing-note">İhtiyaçlarınıza göre şekillenen çözümler.</span>
          </div>
        </section>

        <section className="contact-section section-padding" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy">
              <div className="eyebrow">
                <span className="eyebrow-dot" /> LET'S TALK
              </div>
              <h2>
                Projenizi
                <br /><span>birlikte başlatalım.</span>
              </h2>
              <p>
                İşletmenizin ihtiyaçlarını konuşalım. Size uygun çözümü
                birlikte değerlendirelim.
              </p>
              <div className="contact-promise">
                <CheckCircle2 size={19} />
                <span>İhtiyacınıza özel çözüm yaklaşımı</span>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Demo talebinizi oluşturun</h3>
              <p>Bilgilerinizi bırakın, sonraki adımda sizinle iletişime geçelim.</p>
              <label>
                Adınız Soyadınız
                <input type="text" placeholder="Adınız Soyadınız" required />
              </label>
              <label>
                E-posta adresiniz
                <input type="email" placeholder="ornek@firma.com" required />
              </label>
              <label>
                İlgilendiğiniz çözüm
                <select defaultValue="" required>
                  <option value="" disabled>Bir çözüm seçin</option>
                  <option>ERP Solutions</option>
                  <option>Production Management</option>
                  <option>Project Management</option>
                  <option>Diğer</option>
                </select>
              </label>
              <button type="submit" className="button button-primary form-submit">
                Demo Talep Et <ArrowRight size={18} />
              </button>
              {formMessage && <p className="form-message" role="status">{formMessage}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Logo />
            <p>Smarter Systems. Stronger Businesses.</p>
          </div>
          <div className="footer-links">
            <a href="#home">Ana Sayfa</a>
            <a href="#solutions">Çözümler</a>
            <a href="#about">Hakkımızda</a>
            <a href="#pricing">Fiyatlandırma</a>
            <a href="#contact">İletişim</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} EkinoxSoft. Tüm hakları saklıdır.</span>
          <span>Designed for a smarter future.</span>
        </div>
      </footer>
    </div>
  )
}

export default App