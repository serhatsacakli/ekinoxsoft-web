export const language = import.meta.env.SSR ? import.meta.env.VITE_RENDER_LANGUAGE : /^\/en(?:\/|$)/u.test(window.location.pathname) ? 'en' : 'tr'

export function localize<T>(turkish: T, english: T): T {
  return language === 'en' ? english : turkish
}

export const demoLabel = localize('Demo talep edin', 'Request a demo')

export const siteLinks = [
  { path: '/', label: localize('Ana Sayfa', 'Home') },
  { path: '/erp', label: localize('ERP Çözümleri', 'ERP Solutions') },
  { path: '/production', label: localize('Üretim Yönetimi', 'Production Management') },
  { path: '/projects', label: localize('Proje Yönetimi', 'Project Management') },
  { path: '/ai', label: localize('Yapay Zekâ', 'AI Solutions') },
  { path: '/pricing', label: localize('Paketler', 'Plans') },
  { path: '/about', label: localize('Hakkımızda', 'About') },
]
