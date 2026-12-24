import { Routes, Route, useLocation } from 'react-router-dom'

import Metadata from './Metadata'
import Layout from './components/Layout'
import Home from './pages/Home'
import ERP from './pages/ERP'
import AI from './pages/AI'
import Production from './pages/Production'
import Projects from './pages/Projects'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <>
      <Metadata path={useLocation().pathname.replace(/\/$/u, '') || '/'} />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/erp" element={<ERP />} />
          <Route path="/ai" element={<AI />} />
          <Route path="/production" element={<Production />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
