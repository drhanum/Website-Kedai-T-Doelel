import { CalendarDays, Camera, MessageCircle } from 'lucide-react'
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
        <div className="container event-content">
          <div className="event-heading">
            <CalendarDays aria-hidden="true" size={22} />
            <div>
              <p className="eyebrow">Dokumentasi kegiatan</p>
              <h2 className="section-title">Cerita event kami</h2>
            </div>
          </div>
          {loading && <p className="event-status">Memuat cerita event...</p>}
          {error && <p className="event-status event-status-error">{error}</p>}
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
            <div className="event-grid">
              {moments.map((moment) => (
                <article className="event-card" key={moment.id}>
                  <img
                    className="event-card-image"
                    src={moment.image_url}
                    alt={moment.title}
                  />
                  <div className="event-card-body">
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
                  </div>
                </article>
              ))}
            </div>
          )}
          <div className="event-invitation">
            <div>
              <h3>Punya event yang ingin kami hadiri?</h3>
              <p>Hubungi kami untuk membicarakan kolaborasi dan acara Anda.</p>
            </div>
            <a
              href={`https://wa.me/6281315002696?text=${encodeURIComponent('Halo, saya ingin mengundang Kedai T\'Doelel ke event kami.')}`}
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              <MessageCircle size={18} />
              Hubungi kami
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MomenSpesialPage
