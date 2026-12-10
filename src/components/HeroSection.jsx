import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import { Button, Container } from 'react-bootstrap'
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
      <Container className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker"><span /> Hangat & penuh makna</p>
          <h1>
            Hadirkan yang terbaik untuk <em>setiap momen.</em>
          </h1>
          <p className="hero-description">Kuliner istimewa, buket elegan, dan perlengkapan ibadah berkualitas dalam satu pilihan toko yang hangat dan terpercaya.</p>
          <div className="hero-actions">
            <Button as={Link} to="/katalog/kuliner" variant="warning" className="accent-button">
              <ShoppingBag size={18} /> Jelajahi Produk
            </Button>
            <Button as={Link} to="/custom-order" variant="outline-light" className="hero-outline-button">
              Pesan Custom <ArrowRight size={18} />
            </Button>
          </div>
        </div>
        {slideCount > 1 && (
          <div className="hero-carousel-controls" role="group" aria-label="Kontrol foto produk">
            <Button
              type="button"
              variant="outline-light"
              className="hero-carousel-arrow"
              aria-label="Foto sebelumnya"
              onClick={() => setActiveIndex((currentIndex + slideCount - 1) % slideCount)}
            >
              <ChevronLeft size={18} />
            </Button>
            <div className="hero-carousel-dots">
              {slides.map((product, index) => (
                <Button
                  key={product.image}
                  type="button"
                  variant="light"
                  className={index === currentIndex ? 'hero-carousel-dot is-active' : 'hero-carousel-dot'}
                  aria-label={`Tampilkan foto ${product.label} ${index + 1}`}
                  aria-current={index === currentIndex ? 'true' : undefined}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
            <Button
              type="button"
              variant="outline-light"
              className="hero-carousel-arrow"
              aria-label="Foto berikutnya"
              onClick={() => setActiveIndex((currentIndex + 1) % slideCount)}
            >
              <ChevronRight size={18} />
            </Button>
          </div>
        )}
      </Container>
    </section>
  )
}

export default HeroSection
