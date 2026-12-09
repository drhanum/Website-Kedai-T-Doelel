import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react'
import kedaiLogo from '../assets/kedai-logo.png'

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Custom Order', to: '/custom-order' },
  { label: 'Momen Spesial', to: '/momen-spesial' },
  { label: 'Tentang Kami', to: '/tentang-kami' },
]

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenus = () => {
    setMobileOpen(false)
    setCatalogOpen(false)
  }

  return (
    <header className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <div className="navbar-inner">
        <Link to="/" onClick={closeMenus} className="navbar-brand">
          <img src={kedaiLogo} alt="Kedai T'Doelel" />
          <span>Kedai T&apos;Doelel</span>
        </Link>

        <nav className="navbar-links" aria-label="Navigasi utama">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Beranda</NavLink>
          <div className="catalog-menu" onMouseLeave={() => setCatalogOpen(false)}>
            <button type="button" onClick={() => setCatalogOpen((value) => !value)} className="nav-link catalog-toggle">
              Katalog Produk <ChevronDown size={16} className={`transition ${catalogOpen ? 'rotate-180' : ''}`} />
            </button>
            {catalogOpen && (
              <div className="catalog-dropdown">
                <Link onClick={closeMenus} to="/katalog/kuliner">Kuliner / Makanan</Link>
                <Link onClick={closeMenus} to="/katalog/buket">Buket & Hampers</Link>
                <Link onClick={closeMenus} to="/katalog/mukena">Mukena & Perlengkapan Ibadah</Link>
              </div>
            )}
          </div>
          {navItems.slice(1).map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{item.label}</NavLink>
          ))}
        </nav>

        <div className="navbar-actions">
          <button type="button" onClick={() => setSearchOpen(true)} className="search-button" aria-label="Cari produk">
            <Search size={18} />
          </button>
          <a href="https://wa.me/6281315002696" target="_blank" rel="noreferrer" className="navbar-cta">
            Pesan Sekarang
          </a>
        </div>

        <button type="button" onClick={() => setMobileOpen((value) => !value)} className="menu-button" aria-label="Buka menu">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-nav">
          <Link onClick={closeMenus} to="/" className="mobile-nav-link">Beranda</Link>
          <button type="button" onClick={() => setCatalogOpen((value) => !value)} className="mobile-catalog-toggle">
            Katalog Produk <ChevronDown size={18} className={catalogOpen ? 'rotate-180' : ''} />
          </button>
          {catalogOpen && (
            <div className="mobile-catalog-links">
              <Link onClick={closeMenus} to="/katalog/kuliner">Kuliner / Makanan</Link>
              <Link onClick={closeMenus} to="/katalog/buket">Buket & Hampers</Link>
              <Link onClick={closeMenus} to="/katalog/mukena">Mukena & Perlengkapan Ibadah</Link>
            </div>
          )}
          {navItems.slice(1).map((item) => (
            <Link key={item.to} onClick={closeMenus} to={item.to} className="mobile-nav-link">{item.label}</Link>
          ))}
          <a href="https://wa.me/6281315002696" target="_blank" rel="noreferrer" className="navbar-cta mobile-cta">
            <ShoppingBag size={18} /> Pesan Sekarang
          </a>
        </nav>
      )}

      {searchOpen && (
        <div className="search-overlay" onMouseDown={() => setSearchOpen(false)}>
          <div className="search-panel" onMouseDown={(event) => event.stopPropagation()}>
            <div className="search-row">
              <Search size={20} />
              <input autoFocus type="search" placeholder="Cari kuliner, buket, atau mukena..." />
              <button type="button" onClick={() => setSearchOpen(false)} aria-label="Tutup pencarian"><X size={20} /></button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
