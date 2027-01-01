import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import Home from './pages/Home'
import About from './pages/About'
import NormalDelivery from './pages/NormalDelivery'
import Booking from './pages/Booking'
import PatientPortal from './pages/PatientPortal'
import AdminDashboard from './pages/AdminDashboard'
import Stories from './pages/Stories'
import Contact from './pages/Contact'

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('siteLang') === 'bn' ? 'bn' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('siteLang', lang)
      document.documentElement.lang = lang
    } catch {
      // ignore storage errors
    }
  }, [lang])

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar lang={lang} setLang={setLang} />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/about" element={<About lang={lang} setLang={setLang} />} />
            <Route path="/normal-delivery" element={<NormalDelivery lang={lang} />} />
            <Route path="/book" element={<Booking lang={lang} />} />
            <Route path="/portal" element={<PatientPortal lang={lang} />} />
            <Route path="/admin" element={<AdminDashboard lang={lang} />} />
            <Route path="/stories" element={<Stories lang={lang} setLang={setLang} />} />
            <Route path="/contact" element={<Contact lang={lang} />} />
          </Routes>
        </div>
        <Footer lang={lang} setLang={setLang} />
        <FloatingActions />
      </div>
    </BrowserRouter>
  )
}
