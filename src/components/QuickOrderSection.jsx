import { ArrowUpRight, Gift, Soup, Sparkles } from 'lucide-react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const categories = [
  { title: 'Kuliner / Makanan', text: 'Sajian lezat untuk harian & acara', icon: Soup, to: '/katalog/kuliner', tone: 'warm' },
  { title: 'Buket & Hampers', text: 'Ungkapan indah untuk orang tersayang', icon: Gift, to: '/katalog/buket', tone: 'soft-red' },
  { title: 'Mukena & Ibadah', text: 'Pilihan nyaman untuk beribadah', icon: Sparkles, to: '/katalog/mukena', tone: 'cream' },
]

function QuickOrderSection() {
  return (
    <section className="quick-section">
      <Container>
        <p className="eyebrow">Pilihan cepat</p>
        <h2 className="section-title">Pesan sesuai kebutuhan</h2>
        <Row className="quick-grid g-4">
          {categories.map(({ title, text, icon: Icon, to, tone }) => (
            <Col key={title} xs={12} md={6} lg={4}>
              <Card as={Link} to={to} className="quick-card h-100">
                <div className={`quick-card-icon ${tone}`}><Icon size={26} /></div>
                <div className="quick-card-copy">
                  <div><h3>{title}</h3><p>{text}</p></div>
                  <ArrowUpRight />
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default QuickOrderSection
