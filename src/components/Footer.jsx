import { Clock3, MapPin } from 'lucide-react'
import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <Container>
      <Row className="footer-grid g-4">
        <Col md={4}>
          <div className="footer-brand">Kedai T'Doelel</div>
          <p className="footer-copy">Pilihan hangat untuk sajian istimewa, buket penuh makna, dan perlengkapan ibadah berkualitas.</p>
        </Col>
        <Col md={4}>
          <h3>Navigasi</h3>
          <div className="footer-links">
            <Link to="/katalog/kuliner">Kuliner / Makanan</Link>
            <Link to="/katalog/buket">Buket & Hampers</Link>
            <Link to="/katalog/mukena">Mukena & Perlengkapan Ibadah</Link>
            <Link to="/custom-order">Custom & Pesanan Besar</Link>
          </div>
        </Col>
        <Col md={4}>
          <h3>Kunjungi Kami</h3>
          <div className="footer-links">
            <p><MapPin size={35} /> Jln.Purnawarman Barat No.9 Rt.30 Rw.03 Kel.Sindang Kasih.Kec.Purwakarta Kab.Purwakarta</p>
            <p><Clock3 size={17} /> 13.00 - 18.00</p>
          </div>
          </Col>
        </Row>
        </Container>
      <div className="footer-bottom">© {new Date().getFullYear()} Kedai T'Doelel. Semua hak dilindungi.</div>
    </footer>
  )
}

export default Footer
