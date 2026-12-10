import { CalendarDays, Camera, MessageCircle } from 'lucide-react'
import { Alert, Button, Card, Col, Container, Row, Spinner } from 'react-bootstrap'
import { useSpecialMoments } from '../hooks/useSpecialMoments'

function MomenSpesialPage() {
  const { moments, loading, error } = useSpecialMoments()

  return (
    <div className="page">
      <header className="page-header">
        <div className="page-header-inner">
          <p className="eyebrow">Momen spesial</p>
          <h1>Kedai T&apos;Doelel di Berbagai Event</h1>
          <p>
            Cerita dan dokumentasi saat Kedai T&apos;Doelel hadir meramaikan
            event, bazar, dan kegiatan bersama komunitas.
          </p>
        </div>
      </header>
      <section className="event-section">
        <Container className="event-content">
          <div className="event-heading">
            <CalendarDays aria-hidden="true" size={22} />
            <div>
              <p className="eyebrow">Dokumentasi kegiatan</p>
              <h2 className="section-title">Cerita event kami</h2>
            </div>
          </div>
          {loading && <p className="event-status" role="status"><Spinner size="sm" animation="border" className="me-2" />Memuat cerita event...</p>}
          {error && <Alert variant="danger" className="event-status event-status-error">{error}</Alert>}
          {!loading && !error && moments.length === 0 && (
            <div className="event-empty-state">
              <Camera aria-hidden="true" size={32} />
              <h3>Belum ada dokumentasi event</h3>
              <p>
                Nantikan cerita dan foto saat Kedai T&apos;Doelel hadir di
                kegiatan berikutnya.
              </p>
            </div>
          )}
          {moments.length > 0 && (
            <Row className="event-grid g-4">
              {moments.map((moment) => (
                <Col key={moment.id} xs={12} md={6} lg={4}>
                <Card as="article" className="event-card h-100">
                  <Card.Img
                    variant="top"
                    className="event-card-image"
                    src={moment.image_url}
                    alt={moment.title}
                  />
                  <Card.Body className="event-card-body">
                    <div className="event-card-meta">
                      <span>
                        <CalendarDays size={15} />
                        {new Date(`${moment.event_date}T00:00:00`).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </span>
                      {moment.location && <span>{moment.location}</span>}
                    </div>
                    <h3>{moment.title}</h3>
                    {moment.description && <p>{moment.description}</p>}
                  </Card.Body>
                </Card>
                </Col>
              ))}
            </Row>
          )}
          <div className="event-invitation">
            <div>
              <h3>Punya event yang ingin kami hadiri?</h3>
              <p>Hubungi kami untuk membicarakan kolaborasi dan acara Anda.</p>
            </div>
            <Button
              as="a"
              variant="danger"
              href={`https://wa.me/6281315002696?text=${encodeURIComponent('Halo, saya ingin mengundang Kedai T\'Doelel ke event kami.')}`}
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              <MessageCircle size={18} />
              Hubungi kami
            </Button>
          </div>
        </Container>
      </section>
    </div>
  )
}

export default MomenSpesialPage
