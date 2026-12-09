import { Clock3, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid container">
        <div>
          <div className="footer-brand">Kedai T'Doelel</div>
          <p className="footer-copy">Pilihan hangat untuk sajian istimewa, buket penuh makna, dan perlengkapan ibadah berkualitas.</p>
        </div>
        <div>
          <h3>Navigasi</h3>
          <div className="footer-links">
            <Link to="/katalog/kuliner">Kuliner / Makanan</Link>
            <Link to="/katalog/buket">Buket & Hampers</Link>
            <Link to="/katalog/mukena">Mukena & Perlengkapan Ibadah</Link>
            <Link to="/custom-order">Custom & Pesanan Besar</Link>
          </div>
        </div>
        <div>
          <h3>Kunjungi Kami</h3>
          <div className="footer-links">
            <p><MapPin size={35} /> Jln.Purnawarman Barat No.9 Rt.30 Rw.03 Kel.Sindang Kasih.Kec.Purwakarta Kab.Purwakarta</p>
            <p><Clock3 size={17} /> 13.00 - 18.00</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Kedai T'Doelel. Semua hak dilindungi.</div>
    </footer>
  )
}

export default Footer
