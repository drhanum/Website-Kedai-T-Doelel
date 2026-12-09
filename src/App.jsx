import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import HomePage from './pages/HomePage'
import KulinerPage from './pages/KulinerPage'
import BuketPage from './pages/BuketPage'
import MukenaPage from './pages/MukenaPage'
import CustomOrderPage from './pages/CustomOrderPage'
import MomenSpesialPage from './pages/MomenSpesialPage'
import AboutPage from './pages/AboutPage'
import AdminPage from './pages/AdminPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])

  return null
}

function ManifestSwitcher() {
  const { pathname } = useLocation()

  useEffect(() => {
    const manifestLink = document.querySelector('link[rel="manifest"]')
    if (!manifestLink) return

    manifestLink.setAttribute(
      'href',
      pathname.startsWith('/admin') ? '/manifest-admin.json' : '/manifest.json',
    )
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ManifestSwitcher />
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/katalog/kuliner" element={<KulinerPage />} />
            <Route path="/katalog/buket" element={<BuketPage />} />
            <Route path="/katalog/mukena" element={<MukenaPage />} />
            <Route path="/custom-order" element={<CustomOrderPage />} />
            <Route path="/momen-spesial" element={<MomenSpesialPage />} />
            <Route path="/tentang-kami" element={<AboutPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/kelola-toko" element={<AdminPage section="products" />} />
            <Route path="/admin/momen-spesial" element={<AdminPage section="moments" />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  )
}

export default App
