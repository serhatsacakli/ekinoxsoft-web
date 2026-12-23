import { BrowserRouter, Routes, Route } from 'react-router-dom'

import { language } from './language'
import Layout from './components/Layout'
import Home from './pages/Home'
import ERP from './pages/ERP'
import Production from './pages/Production'
import Projects from './pages/Projects'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <BrowserRouter basename={language === 'en' ? '/en' : '/'}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/erp" element={<ERP />} />
          <Route path="/production" element={<Production />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
