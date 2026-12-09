import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { formatPriceRange } from "../lib/formatPriceRange";
import {
  formatSubcategoryLabel,
  getUniqueSubcategories,
  normalizeSubcategory,
} from "../lib/subcategories";

function KulinerPage() {
  const [subcategory, setSubcategory] = useState("");
  const { products: databaseProducts, loading } = useProducts("kuliner");
  const subcategories = getUniqueSubcategories(databaseProducts);
  const visibleProducts = !subcategory
    ? databaseProducts
    : databaseProducts.filter(
        (item) => normalizeSubcategory(item.subcategory) === subcategory,
      );

  return (
    <div className="page">
      <header className="page-header">
        <div className="page-header-inner">
          <p className="eyebrow">Katalog lengkap</p>
          <h1>Kuliner / Makanan</h1>
          <p>
            Pilihan sajian hangat dan lezat untuk harian, acara keluarga, hingga
            pesanan dalam jumlah besar.
          </p>
        </div>
      </header>
      <section className="catalog-section container">
        {subcategories.length > 0 && (
          <div className="filter-bar">
            <button
              type="button"
              onClick={() => setSubcategory("")}
              className={
                !subcategory ? "filter-button active" : "filter-button"
              }
            >
              Semua
            </button>
            {subcategories.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setSubcategory(item.value)}
                className={
                  subcategory === item.value
                    ? "filter-button active"
                    : "filter-button"
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        {loading && <p className="catalog-status">Memuat produk...</p>}
        <div className="catalog-grid">
          {visibleProducts.map((item, index) => (
            <article key={item.name} className="catalog-card">
              {item.image_url ? (
                <img
                  className="catalog-card-image"
                  src={item.image_url}
                  alt={item.name}
                />
              ) : (
                <div className="catalog-card-image">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              <div className="catalog-card-body">
                {item.subcategory && (
                  <p className="product-category">
                    {formatSubcategoryLabel(item.subcategory)}
                  </p>
                )}
                <h2>{item.name}</h2>
                {item.description && (
                  <p className="catalog-card-detail">{item.description}</p>
                )}
                <div className="catalog-card-footer">
                  <strong>{formatPriceRange(item)}</strong>
                  <a
                    href={`https://wa.me/6281315002696?text=Halo, saya ingin memesan ${item.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="whatsapp-button"
                  >
                    <MessageCircle size={16} /> Pesan
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default KulinerPage;
