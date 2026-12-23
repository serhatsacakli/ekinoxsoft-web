import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { language } from './language'
import { styles } from './styles'

document.documentElement.lang = language
if (import.meta.env.DEV) {
  const style = document.createElement('style')
  style.textContent = styles
  document.head.append(style)
}

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={language === 'en' ? '/en/' : '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
