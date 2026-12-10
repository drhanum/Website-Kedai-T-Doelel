import { useState } from "react";
import { MessageCircle, PackageCheck, Palette, Users } from "lucide-react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";

function CustomOrderPage() {
  const [form, setForm] = useState({
    name: "",
    category: "Snack Box",
    quantity: "",
    date: "",
    notes: "",
  });
  const update = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  const sendToWhatsapp = (event) => {
    event.preventDefault();
    const message = `Halo Kedai T'Doelel, saya ingin custom pesanan:\nNama: ${form.name}\nJenis: ${form.category}\nJumlah: ${form.quantity}\nTanggal: ${form.date}\nCatatan: ${form.notes}`;
    window.open(
      `https://wa.me/6281315002696?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="page">
      <header className="page-header">
        <div className="page-header-inner">
          <p className="eyebrow">Pesan sesuai acara</p>
          <h1>Custom & Pesanan Besar</h1>
          <p>
            Rancang paket kuliner, buket, atau hampers yang pas untuk acara
            Anda.
          </p>
        </div>
      </header>
      <Container as="section" className="custom-order-section">
        <Row className="custom-order-grid g-4">
          <Col lg={5}>
            <h2 className="section-title">Pilihan layanan</h2>
            <div className="custom-service-list">
              {[
                {
                  icon: PackageCheck,
                  title: "Snack Box & Nasi Box",
                  text: "Untuk rapat, acara kantor, syukuran, dan seminar.",
                },
                {
                  icon: Palette,
                  title: "Custom Buket & Hampers",
                  text: "Tema warna, isi produk, dan kartu ucapan sesuai pesanan.",
                },
                {
                  icon: Users,
                  title: "Pesanan Acara Besar",
                  text: "Perencanaan jumlah, pengemasan, dan jadwal pengiriman.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="custom-service">
                  <div className="custom-service-icon">
                    <Icon />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </Col>
          <Col lg={7}>
          <Form onSubmit={sendToWhatsapp} className="custom-order-form">
            <h2>Simulasi Pemesanan</h2>
            <Row className="form-grid g-3">
              <Form.Group as={Col} md={6}>
                <Form.Label>Nama</Form.Label>
                <Form.Control
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                />
              </Form.Group>
              <Form.Group as={Col} md={6}>
                <Form.Label>Jenis Pesanan</Form.Label>
                <Form.Select name="category" value={form.category} onChange={update}>
                  <option>Snack Box</option>
                  <option>Bandros</option>
                  <option>Surabi</option>
                  <option>Pudding</option>
                  <option>Baso Aci/Mie Jebew</option>
                  <option>Custom Buket</option>
                  <option>Hampers Acara</option>
                </Form.Select>
              </Form.Group>
              <Form.Group as={Col} md={6}>
                <Form.Label>Jumlah Pesanan</Form.Label>
                <Form.Control
                  name="quantity"
                  value={form.quantity}
                  onChange={update}
                  required
                  placeholder="Contoh: 50 box"
                />
              </Form.Group>
              <Form.Group as={Col} md={6}>
                <Form.Label>Tanggal Acara</Form.Label>
                <Form.Control
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={update}
                  required
                />
              </Form.Group>
              <Form.Group as={Col} xs={12}>
                <Form.Label>Catatan pesanan</Form.Label>
                <Form.Control
                  as="textarea"
                  name="notes"
                  value={form.notes}
                  onChange={update}
                  rows="4"
                  placeholder="Tema, rasa, warna, kartu ucapan, atau kebutuhan khusus..."
                />
              </Form.Group>
            </Row>
            <Button type="submit" variant="danger" className="primary-button form-submit">
              <MessageCircle size={18} /> Kirim ke WhatsApp
            </Button>
          </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default CustomOrderPage;
