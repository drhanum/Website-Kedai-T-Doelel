import {
  ArrowRight,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import previewAboutImage from "../assets/preview-about.jpeg";

function AboutPreviewSection() {
  return (
    <section className="about-preview">
      <div className="container about-preview-grid">
        <div className="about-preview-art">
          <img src={previewAboutImage} alt="Tentang Kedai T'Doelel" />
        </div>
        <div>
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
          <Link to="/tentang-kami" className="about-preview-link">
            Kenali Kami <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default AboutPreviewSection;
