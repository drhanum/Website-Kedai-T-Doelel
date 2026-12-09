import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import mie from '../assets/mie.jpeg'
import mie2 from '../assets/mie2.jpeg'
import surabi from '../assets/surabi.jpeg'
import surabi2 from '../assets/surabi2.jpeg'

const slides = [
  { image: mie, label: 'Mie Jebew' },
  { image: mie2, label: 'Mie Jebew' },
  { image: surabi, label: 'Surabi Bandros' },
  { image: surabi2, label: 'Surabi Bandros' },
]

function HeroSection() {
  const slideCount = slides.length
  const [activeIndex, setActiveIndex] = useState(0)
  const currentIndex = slideCount ? activeIndex % slideCount : 0

  useEffect(() => {
    if (slideCount < 2) return

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slideCount)
    }, 5000)

    return () => window.clearInterval(intervalId)
  }, [slideCount])

  return (
    <section className="hero">
      <div className="hero-carousel" aria-hidden="true">
        {slides.map((product, index) => (
          <div
            key={product.image}
            className={index === currentIndex ? 'hero-slide is-active' : 'hero-slide'}
            style={{ backgroundImage: `url("${product.image}")` }}
          />
        ))}
      </div>
      <div className="hero-inner container">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> Hangat & penuh makna</p>
          <h1>
            Hadirkan yang terbaik untuk <em>setiap momen.</em>
          </h1>
          <p className="hero-description">Kuliner istimewa, buket elegan, dan perlengkapan ibadah berkualitas dalam satu pilihan toko yang hangat dan terpercaya.</p>
          <div className="hero-actions">
            <Link to="/katalog/kuliner" className="accent-button">
              <ShoppingBag size={18} /> Jelajahi Produk
            </Link>
            <Link to="/custom-order" className="hero-outline-button">
              Pesan Custom <ArrowRight size={18} />
            </Link>
          </div>
        </div>
        {slideCount > 1 && (
          <div className="hero-carousel-controls" role="group" aria-label="Kontrol foto produk">
            <button
              type="button"
              className="hero-carousel-arrow"
              aria-label="Foto sebelumnya"
              onClick={() => setActiveIndex((currentIndex + slideCount - 1) % slideCount)}
            >
              <ChevronLeft size={18} />
            </button>
            <div className="hero-carousel-dots">
              {slides.map((product, index) => (
                <button
                  key={product.image}
                  type="button"
                  className={index === currentIndex ? 'hero-carousel-dot is-active' : 'hero-carousel-dot'}
                  aria-label={`Tampilkan foto ${product.label} ${index + 1}`}
                  aria-current={index === currentIndex ? 'true' : undefined}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
            <button
              type="button"
              className="hero-carousel-arrow"
              aria-label="Foto berikutnya"
              onClick={() => setActiveIndex((currentIndex + 1) % slideCount)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default HeroSection
