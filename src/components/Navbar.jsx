import { useEffect, useState } from 'react'
import { Button, Container, Form, Modal, Nav, Navbar as BootstrapNavbar, NavDropdown } from 'react-bootstrap'
import { Link, NavLink } from 'react-router-dom'
import { Search } from 'lucide-react'
import kedaiLogo from '../assets/kedai-logo.png'

const navItems = [
  { label: 'Beranda', to: '/' },
  { label: 'Custom Order', to: '/custom-order' },
  { label: 'Momen Spesial', to: '/momen-spesial' },
  { label: 'Tentang Kami', to: '/tentang-kami' },
]

function Navbar() {
  const [expanded, setExpanded] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setExpanded(false)

  return (
    <>
      <BootstrapNavbar
        expand="lg"
        sticky="top"
        expanded={expanded}
        onToggle={setExpanded}
        className={scrolled ? 'site-navbar scrolled' : 'site-navbar'}
      >
        <Container className="navbar-inner">
          <BootstrapNavbar.Brand as={Link} to="/" onClick={closeMenu} className="navbar-brand">
            <img src={kedaiLogo} alt="" />
            <span>Kedai T&apos;Doelel</span>
          </BootstrapNavbar.Brand>
          <BootstrapNavbar.Toggle aria-controls="primary-navigation" aria-label="Buka menu" />
          <BootstrapNavbar.Collapse id="primary-navigation">
            <Nav className="navbar-links">
              {navItems.slice(0, 1).map((item) => (
                <Nav.Link
                  as={NavLink}
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className="nav-link"
                >
                  {item.label}
                </Nav.Link>
              ))}
              <NavDropdown title="Katalog Produk" id="catalog-navigation">
                <NavDropdown.Item as={Link} to="/katalog/kuliner" onClick={closeMenu}>Kuliner / Makanan</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/katalog/buket" onClick={closeMenu}>Buket &amp; Hampers</NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/katalog/mukena" onClick={closeMenu}>Mukena &amp; Perlengkapan Ibadah</NavDropdown.Item>
              </NavDropdown>
              {navItems.slice(1).map((item) => (
                <Nav.Link
                  as={NavLink}
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className="nav-link"
                >
                  {item.label}
                </Nav.Link>
              ))}
            </Nav>
            <div className="navbar-actions">
              <Button
                type="button"
                variant="outline-danger"
                onClick={() => setSearchOpen(true)}
                className="search-button"
                aria-label="Cari produk"
              >
                <Search size={18} />
              </Button>
              <Button
                as="a"
                href="https://wa.me/6281315002696"
                target="_blank"
                rel="noreferrer"
                className="navbar-cta"
              >
                Pesan Sekarang
              </Button>
            </div>
          </BootstrapNavbar.Collapse>
        </Container>
      </BootstrapNavbar>

      <Modal show={searchOpen} onHide={() => setSearchOpen(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Cari produk</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form role="search">
            <Form.Control
              autoFocus
              type="search"
              placeholder="Cari kuliner, buket, atau mukena..."
              aria-label="Cari produk"
            />
          </Form>
        </Modal.Body>
      </Modal>
    </>
  )
}

export default Navbar
