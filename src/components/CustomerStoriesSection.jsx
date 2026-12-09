import { useEffect, useRef, useState } from "react";
import { Plus, X } from "lucide-react";
import { supabase } from "../lib/supabase";

function CustomerStoriesSection() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialogRef = useRef(null);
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
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (dialogOpen && !dialog.open) dialog.showModal();
    if (!dialogOpen && dialog.open) dialog.close();
  }, [dialogOpen]);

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

  return (
    <section className="testimonials">
      <div className="container">
        <p className="eyebrow">Testimoni pelanggan</p>
        <h2 className="section-title">Cerita dari pelanggan</h2>
        {loading && <p className="testimonial-status">Memuat cerita pelanggan...</p>}
        {loadError && <p className="testimonial-status testimonial-status-error">{loadError}</p>}
        {!loading && !loadError && stories.length === 0 && (
          <p className="testimonial-status">Belum ada cerita pelanggan. Jadilah yang pertama berbagi.</p>
        )}
        {submitMessage && <p className="testimonial-status" role="status">{submitMessage}</p>}
        {stories.length > 0 && (
          <div className="testimonial-grid">
            {stories.map((item) => (
              <blockquote key={item.id}>
                <p>“{item.story}”</p>
                <footer>— {item.name}</footer>
              </blockquote>
            ))}
            <button
              type="button"
              className="testimonial-add-card"
              onClick={() => {
                setSubmitError("");
                setDialogOpen(true);
              }}
            >
              <span className="testimonial-add-icon"><Plus size={38} /></span>
              <span>Bagikan cerita Anda</span>
            </button>
          </div>
        )}
        {stories.length === 0 && (
          <div className="testimonial-grid">
            <button
              type="button"
              className="testimonial-add-card"
              onClick={() => {
                setSubmitError("");
                setDialogOpen(true);
              }}
            >
              <span className="testimonial-add-icon"><Plus size={38} /></span>
              <span>Bagikan cerita Anda</span>
            </button>
          </div>
        )}
        <dialog
          ref={dialogRef}
          className="testimonial-dialog"
          onClose={() => setDialogOpen(false)}
          aria-labelledby="testimonial-dialog-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDialogOpen(false);
          }}
        >
          <button
            type="button"
            className="testimonial-dialog-close"
            aria-label="Tutup formulir"
            onClick={() => setDialogOpen(false)}
          >
            <X size={20} />
          </button>
          <form className="testimonial-form" onSubmit={submitStory}>
            <h3 id="testimonial-dialog-title">Bagikan cerita Anda</h3>
            <p>Ceritakan pengalaman Anda berbelanja di Kedai T&apos;Doelel. Tidak perlu login; cerita akan langsung ditampilkan.</p>
            <label>
              Nama
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={80}
                required
              />
            </label>
            <label>
              Cerita Anda
              <textarea
                value={story}
                onChange={(event) => setStory(event.target.value)}
                minLength={10}
                maxLength={1000}
                rows={4}
                required
              />
            </label>
            {submitError && <p className="testimonial-status testimonial-status-error">{submitError}</p>}
            <button type="submit" className="primary-button" disabled={submitting}>
              {submitting ? "Mengirim..." : "Kirim Cerita"}
            </button>
          </form>
        </dialog>
      </div>
    </section>
  );
}

export default CustomerStoriesSection;
