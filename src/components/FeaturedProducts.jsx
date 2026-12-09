import { useRef } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { formatPriceRange } from '../lib/formatPriceRange'

const emptyProducts = []
const categoryLabels = {
  kuliner: 'Kuliner',
  buket: 'Buket & Hampers',
  mukena: 'Mukena & Ibadah',
}
const categoryRoutes = {
  kuliner: '/katalog/kuliner',
  buket: '/katalog/buket',
  mukena: '/katalog/mukena',
}

function FeaturedProducts() {
  const { products, loading, error } = useProducts(null, emptyProducts, undefined, true)
  const productsTrack = useRef(null)

  const scrollProducts = (direction) => {
    productsTrack.current?.scrollBy({
      left: direction * productsTrack.current.clientWidth * 0.8,
      behavior: 'smooth',
    })
  }

  return (
    <section className="featured-section">
      <div className="container">
        <div className="section-heading-row">
          <div><p className="eyebrow">Dari katalog</p><h2 className="section-title">Produk unggulan</h2></div>
          <div className="featured-heading-actions">
            {products.length > 1 && (
              <div className="featured-carousel-controls" role="group" aria-label="Kontrol produk unggulan">
                <button type="button" aria-label="Produk sebelumnya" onClick={() => scrollProducts(-1)}>
                  <ChevronLeft size={18} />
                </button>
                <button type="button" aria-label="Produk berikutnya" onClick={() => scrollProducts(1)}>
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
            <Link to={categoryRoutes[products[0]?.category] ?? '/katalog/kuliner'} className="section-link">Lihat katalog <ArrowRight size={16} /></Link>
          </div>
        </div>
        {loading && <p className="featured-status">Memuat produk unggulan...</p>}
        {error && <p className="featured-status featured-status-error">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p className="featured-status">Belum ada produk yang ditandai sebagai unggulan.</p>
        )}
        {products.length > 0 && (
          <div className="featured-grid" ref={productsTrack} aria-label="Daftar produk unggulan">
            {products.map((product, index) => (
              <article key={product.id ?? product.name} className="product-card">
                <div className="product-card-image">
                  {product.image_url
                    ? <img src={product.image_url} alt={product.name} />
                    : <span>{String(index + 1).padStart(2, '0')}</span>}
                  <span className="product-badge"><Star size={12} fill="currentColor" /> Unggulan</span>
                </div>
                <div className="product-card-body">
                  <p className="product-category">{categoryLabels[product.category] ?? product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="product-price">{formatPriceRange(product)}</p>
                  <a href={`https://wa.me/6281315002696?text=${encodeURIComponent(`Halo, saya tertarik dengan ${product.name}`)}`} target="_blank" rel="noreferrer" className="outline-button product-order">Pesan via WhatsApp</a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedProducts
