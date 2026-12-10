import {
  Clock3,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Card, Col, Container, Row } from "react-bootstrap";
import aboutKedaiImage from "../assets/about-kedai.jpeg";
import CustomerStoriesSection from "../components/CustomerStoriesSection";

function AboutPage() {
  return (
    <div className="page">
      <header className="page-header">
        <div className="page-header-inner">
          <p className="eyebrow">Tentang kami</p>
          <h1>Cerita Kedai T'Doelel</h1>
          <p>
            Mempertemukan rasa, keindahan, dan makna dalam satu pelayanan yang
            hangat.
          </p>
        </div>
      </header>
      <Container as="section" className="about-story">
        <Row className="about-story-grid g-4 align-items-center">
          <Col lg={6}>
          <div className="about-story-art">
            <img src={aboutKedaiImage} alt="Cerita Kedai T'Doelel" />
          </div>
          </Col>
          <Col lg={6}>
            <p className="eyebrow">Cerita kami</p>
            <h2 className="section-title">
              Melayani setiap momen dengan perhatian pada detail
            </h2>
            <p className="about-story-copy">
              Kedai T'Doelel lahir dari keinginan menghadirkan produk
              berkualitas yang tidak hanya indah dilihat, tetapi juga memberi
              pengalaman hangat bagi pembeli dan penerima. Kami melayani
              kebutuhan kuliner, buket, hampers, serta perlengkapan ibadah untuk
              setiap kesempatan.
            </p>
          </Col>
        </Row>
        <Row className="about-values-grid g-3">
          {[
            {
              icon: HeartHandshake,
              title: "Pelayanan hangat",
              text: "Kami mendampingi setiap pesanan dengan komunikasi jelas.",
            },
            {
              icon: ShieldCheck,
              title: "Kualitas terjaga",
              text: "Pemilihan bahan dan pengemasan dilakukan dengan teliti.",
            },
            {
              icon: Sparkles,
              title: "Tampilan elegan",
              text: "Setiap detail disusun agar cocok untuk hadiah maupun acara.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <Col key={title} md={4}>
            <Card className="about-value-card h-100">
              <Card.Body>
                <Icon />
                <Card.Title as="h3">{title}</Card.Title>
                <Card.Text>{text}</Card.Text>
              </Card.Body>
            </Card>
            </Col>
          ))}
        </Row>
      </Container>
      <CustomerStoriesSection />
      <Container as="section" className="location-section">
        <Row className="location-grid g-4">
          <Col lg={7}>
          <div className="map-frame">
            <iframe
              title="Lokasi Kedai T'Doelel"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.6624510818747!2d107.4414892735596!3d-6.564220964166214!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e690fccf3b5a6b7%3A0x394c984c98def493!2sKedai%20tdoelel%20(Bandros_surabi_tdoelel)!5e0!3m2!1sen!2sid!4v1796554447264!5m2!1sen!2sidx"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          </Col>
          <Col lg={5}>
          <Card className="location-card h-100"><Card.Body>
            <p className="eyebrow">Lokasi & jam</p>
            <h2>Kunjungi toko kami</h2>
            <div className="location-details">
              <p>
                <MapPin />
                <span>
                  <strong>Alamat</strong>
                  <br />
                  Jln.Purnawarman Barat No.9 Rt.30 Rw.03 Kel.Sindang
                  Kasih.Kec.Purwakarta Kab.Purwakarta
                </span>
              </p>
              <p>
                <Clock3 />
                <span>
                  <strong>Jam operasional</strong>
                  <br />
                  Senin - Sabtu: 13.00 - 18.00
                  <br />
                  Minggu: Tutup
                </span>
              </p>
            </div>
            <a
              href="https://maps.app.goo.gl/fwPBSHbLiX1esGvF8"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Buka Google Maps
            </a>
          </Card.Body></Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default AboutPage;
