import { useState } from "react";
import { MessageCircle, PackageCheck, Palette, Users } from "lucide-react";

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
      <section className="custom-order-section container">
        <div className="custom-order-grid">
          <div>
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
          </div>
          <form onSubmit={sendToWhatsapp} className="custom-order-form">
            <h2>Simulasi Pemesanan</h2>
            <div className="form-grid">
              <label>
                Nama
                <input
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                />
              </label>
              <label>
                Jenis Pesanan
                <select name="category" value={form.category} onChange={update}>
                  <option>Snack Box</option>
                  <option>Bandros</option>
                  <option>Surabi</option>
                  <option>Pudding</option>
                  <option>Baso Aci/Mie Jebew</option>
                  <option>Custom Buket</option>
                  <option>Hampers Acara</option>
                </select>
              </label>
              <label>
                Jumlah Pesanan
                <input
                  name="quantity"
                  value={form.quantity}
                  onChange={update}
                  required
                  placeholder="Contoh: 50 box"
                />
              </label>
              <label>
                Tanggal Acara
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={update}
                  required
                />
              </label>
              <label className="full-width">
                Catatan pesanan
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={update}
                  rows="4"
                  placeholder="Tema, rasa, warna, kartu ucapan, atau kebutuhan khusus..."
                />
              </label>
            </div>
            <button type="submit" className="primary-button form-submit">
              <MessageCircle size={18} /> Kirim ke WhatsApp
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default CustomOrderPage;
