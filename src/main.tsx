import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css'
import App from './App.tsx'
import { language, localize } from './language'

document.documentElement.lang = language
document.title = localize('21/23 Coreware | ERP, Üretim ve Proje Yönetimi', '21/23 Coreware | ERP, Production and Project Management')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
