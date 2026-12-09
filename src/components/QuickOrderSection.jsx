import { ArrowUpRight, Gift, Soup, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const categories = [
  { title: 'Kuliner / Makanan', text: 'Sajian lezat untuk harian & acara', icon: Soup, to: '/katalog/kuliner', tone: 'warm' },
  { title: 'Buket & Hampers', text: 'Ungkapan indah untuk orang tersayang', icon: Gift, to: '/katalog/buket', tone: 'soft-red' },
  { title: 'Mukena & Ibadah', text: 'Pilihan nyaman untuk beribadah', icon: Sparkles, to: '/katalog/mukena', tone: 'cream' },
]

function QuickOrderSection() {
  return (
    <section className="quick-section">
      <div className="container">
        <p className="eyebrow">Pilihan cepat</p>
        <h2 className="section-title">Pesan sesuai kebutuhan</h2>
        <div className="quick-grid">
          {categories.map(({ title, text, icon: Icon, to, tone }) => (
            <Link key={title} to={to} className="quick-card">
              <div className={`quick-card-icon ${tone}`}><Icon size={26} /></div>
              <div className="quick-card-copy">
                <div><h3>{title}</h3><p>{text}</p></div>
                <ArrowUpRight />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QuickOrderSection
