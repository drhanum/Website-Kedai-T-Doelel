import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import previewAboutImage from "../assets/preview-about.jpeg";

function AboutPreviewSection() {
  return (
    <section className="about-preview">
      <Container>
      <Row className="about-preview-grid g-5 align-items-center">
        <Col lg={6}>
        <div className="about-preview-art">
          <img src={previewAboutImage} alt="Tentang Kedai T'Doelel" />
        </div>
        </Col>
        <Col lg={6}>
          <p className="eyebrow">Tentang Kedai T'Doelel</p>
          <h2 className="section-title">
            Dibuat dengan hati, untuk momen yang berarti
          </h2>
          <p className="about-preview-description">
            Kami mengutamakan kualitas, tampilan elegan, dan pelayanan hangat
            pada setiap pesanan. Setiap detail dipersiapkan agar penerima merasa
            istimewa.
          </p>
          <div className="about-preview-values">
            {[
              { icon: HeartHandshake, text: "Pelayanan Hangat" },
              { icon: ShieldCheck, text: "Kualitas Terjaga" },
              { icon: Sparkles, text: "Tampilan Elegan" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="about-value">
                <Icon size={20} />
                <span>{text}</span>
              </div>
            ))}
          </div>
          <Button as={Link} to="/tentang-kami" variant="outline-danger" className="about-preview-link">
            Kenali Kami <ArrowRight size={18} />
          </Button>
        </Col>
      </Row>
      </Container>
    </section>
  );
}

export default AboutPreviewSection;
