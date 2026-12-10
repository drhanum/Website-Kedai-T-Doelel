import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  PackageCheck,
  Ribbon,
} from "lucide-react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import bandros from "../assets/bandros.jpeg";
import buket from "../assets/buket.jpeg";
import pudding from "../assets/pudding.jpeg";
import mukena from "../assets/mukena.jpeg";

const slides = [
  { image: bandros, label: "Bandros" },
  { image: buket, label: "Buket" },
  { image: pudding, label: "Pudding" },
  { image: mukena, label: "Mukena" },
];

function CustomOrdersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideCount = slides.length;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slideCount);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [slideCount]);

  return (
    <section className="custom-preview">
      <Container>
      <Row className="custom-preview-grid g-5 align-items-center">
        <Col lg={6}>
        <div
          className="custom-preview-art"
          role="region"
          aria-roledescription="carousel"
          aria-label="Foto produk Kedai T'Doelel"
        >
          {slides.map((slide, index) => (
            <img
              key={slide.label}
              className={
                index === activeIndex
                  ? "custom-preview-slide is-active"
                  : "custom-preview-slide"
              }
              src={slide.image}
              alt={slide.label}
              aria-hidden={index !== activeIndex}
            />
          ))}
          <p className="custom-preview-caption" aria-live="polite">
            {slides[activeIndex].label}
          </p>
          <div
            className="custom-preview-carousel-controls"
            role="group"
            aria-label="Kontrol foto produk"
          >
            <Button
              type="button"
              variant="outline-light"
              className="custom-preview-carousel-arrow"
              aria-label="Foto sebelumnya"
              onClick={() =>
                setActiveIndex((activeIndex + slideCount - 1) % slideCount)
              }
            >
              <ChevronLeft size={18} />
            </Button>
            <div className="custom-preview-carousel-dots">
              {slides.map((slide, index) => (
                <Button
                  key={slide.label}
                  type="button"
                  variant="light"
                  className={
                    index === activeIndex
                      ? "custom-preview-carousel-dot is-active"
                      : "custom-preview-carousel-dot"
                  }
                  aria-label={`Tampilkan foto ${slide.label}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
            <Button
              type="button"
              variant="outline-light"
              className="custom-preview-carousel-arrow"
              aria-label="Foto berikutnya"
              onClick={() => setActiveIndex((activeIndex + 1) % slideCount)}
            >
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
        </Col>
        <Col lg={6}>
        <div>
          <p className="eyebrow">Pesanan spesial</p>
          <h2 className="section-title">
            Bentuk pesanan sesuai cerita acara Anda
          </h2>
          <p className="custom-preview-description">
            Kami membantu menyiapkan snack box, hampers, buket custom, hingga
            paket dalam jumlah besar dengan konsep yang elegan dan hangat.
          </p>
          <div className="custom-preview-meta">
            <span>
              <Ribbon size={18} /> Konsep custom
            </span>
            <span>
              <PackageCheck size={18} /> Pesanan besar
            </span>
          </div>
          <Button as={Link} to="/custom-order" variant="danger" className="primary-button">
            Atur Pesanan <ArrowRight size={18} />
          </Button>
        </div>
        </Col>
      </Row>
      </Container>
    </section>
  );
}

export default CustomOrdersSection;
