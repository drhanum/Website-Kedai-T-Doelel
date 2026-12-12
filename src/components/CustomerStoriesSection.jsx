import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Quote } from "lucide-react";
import { supabase } from "../lib/supabase";
import { Alert, Button, Card, Container, Form, Modal } from "react-bootstrap";

function CustomerStoriesSection() {
  const storiesTrack = useRef(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(Boolean(supabase));
  const [loadError, setLoadError] = useState(
    supabase ? "" : "Cerita pelanggan belum dapat dimuat karena Supabase belum dikonfigurasi.",
  );
  const [name, setName] = useState("");
  const [story, setStory] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    if (!supabase) return;

    let active = true;

    const loadStories = async () => {
      try {
        const { data, error } = await supabase
          .from("customer_stories")
          .select("id, name, story, created_at")
          .eq("is_active", true)
          .order("created_at", { ascending: false });

        if (error) throw error;
        if (active) setStories(data ?? []);
      } catch (error) {
        if (active) setLoadError(error.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadStories();
    return () => {
      active = false;
    };
  }, []);

  const submitStory = async (event) => {
    event.preventDefault();
    if (!supabase) {
      setSubmitError("Cerita belum dapat dikirim karena Supabase belum dikonfigurasi.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    setSubmitMessage("");

    try {
      const { data, error } = await supabase
        .from("customer_stories")
        .insert({ name: name.trim(), story: story.trim() })
        .select("id, name, story, created_at")
        .single();

      if (error) throw error;

      setStories((current) => [data, ...current]);
      setName("");
      setStory("");
      setSubmitMessage("Terima kasih! Cerita Anda sudah ditampilkan.");
      setDialogOpen(false);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const scrollStories = (direction) => {
    storiesTrack.current?.scrollBy({
      left: direction * storiesTrack.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="testimonials">
      <Container>
        <div className="section-heading-row testimonial-heading-row">
          <div>
            <p className="eyebrow">Testimoni pelanggan</p>
            <h2 className="section-title">Cerita dari pelanggan</h2>
          </div>
          {stories.length > 1 && (
            <div className="testimonial-carousel-controls" role="group" aria-label="Kontrol cerita pelanggan">
              <button type="button" aria-label="Cerita sebelumnya" onClick={() => scrollStories(-1)}>
                <ChevronLeft size={18} />
              </button>
              <button type="button" aria-label="Cerita berikutnya" onClick={() => scrollStories(1)}>
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
        {loading && <p className="testimonial-status">Memuat cerita pelanggan...</p>}
        {loadError && <p className="testimonial-status testimonial-status-error">{loadError}</p>}
        {!loading && !loadError && stories.length === 0 && (
          <p className="testimonial-status">Belum ada cerita pelanggan. Jadilah yang pertama berbagi.</p>
        )}
        {submitMessage && <p className="testimonial-status" role="status">{submitMessage}</p>}
        {(stories.length > 0 || (!loading && !loadError)) && (
          <div className="testimonial-grid" ref={storiesTrack} aria-label="Daftar cerita pelanggan">
            {stories.map((item) => (
              <Card as="article" key={item.id} className="testimonial-card">
                <Card.Body>
                  <span className="testimonial-card-icon" aria-hidden="true">
                    <Quote size={18} fill="currentColor" />
                  </span>
                  <Card.Text>“{item.story}”</Card.Text>
                  <Card.Footer>— {item.name}</Card.Footer>
                </Card.Body>
              </Card>
            ))}
            <Button
              type="button"
              variant="outline-danger"
              className="testimonial-add-card"
              onClick={() => {
                setSubmitError("");
                setDialogOpen(true);
              }}
            >
              <span className="testimonial-add-icon"><Plus size={38} /></span>
              <span>Bagikan cerita Anda</span>
            </Button>
          </div>
        )}
        <Modal show={dialogOpen} onHide={() => setDialogOpen(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Bagikan cerita Anda</Modal.Title>
          </Modal.Header>
          <Modal.Body>
          <Form className="testimonial-form" onSubmit={submitStory}>
            <p>Ceritakan pengalaman Anda berbelanja di Kedai T&apos;Doelel. Tidak perlu login; cerita akan langsung ditampilkan.</p>
            <Form.Group className="mb-3">
              <Form.Label>Nama</Form.Label>
              <Form.Control
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={80}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Cerita Anda</Form.Label>
              <Form.Control
                as="textarea"
                value={story}
                onChange={(event) => setStory(event.target.value)}
                minLength={10}
                maxLength={1000}
                rows={4}
                required
              />
            </Form.Group>
            {submitError && <Alert variant="danger">{submitError}</Alert>}
            <Button type="submit" variant="danger" className="primary-button" disabled={submitting}>
              {submitting ? "Mengirim..." : "Kirim Cerita"}
            </Button>
          </Form>
          </Modal.Body>
        </Modal>
      </Container>
    </section>
  );
}

export default CustomerStoriesSection;
