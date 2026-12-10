import { Button, Card, Col, Container, Row, Spinner } from 'react-bootstrap'
import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { useProducts } from '../hooks/useProducts'
import { formatPriceRange } from '../lib/formatPriceRange'
import {
  formatSubcategoryLabel,
  getUniqueSubcategories,
  normalizeSubcategory,
} from '../lib/subcategories'

function CatalogPage({ category, title, description, orderMessage }) {
  const [subcategory, setSubcategory] = useState('')
  const { products, loading, error } = useProducts(category)
  const subcategories = getUniqueSubcategories(products)
  const visibleProducts = !subcategory
    ? products
    : products.filter((item) => normalizeSubcategory(item.subcategory) === subcategory)

  return (
    <div className="page">
      <header className="page-header">
        <Container className="page-header-inner">
          <p className="eyebrow">Katalog lengkap</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </Container>
      </header>
      <Container as="section" className="catalog-section">
        {subcategories.length > 0 && (
          <div className="filter-bar" aria-label="Filter subkategori">
            <Button
              type="button"
              variant={!subcategory ? 'danger' : 'outline-danger'}
              onClick={() => setSubcategory('')}
              className={!subcategory ? 'filter-button active' : 'filter-button'}
            >
              Semua
            </Button>
            {subcategories.map((item) => (
              <Button
                key={item.value}
                type="button"
                variant={subcategory === item.value ? 'danger' : 'outline-danger'}
                onClick={() => setSubcategory(item.value)}
                className={subcategory === item.value ? 'filter-button active' : 'filter-button'}
              >
                {item.label}
              </Button>
            ))}
          </div>
        )}
        {loading && (
          <p className="catalog-status" role="status">
            <Spinner size="sm" animation="border" className="me-2" />
            Memuat produk...
          </p>
        )}
        {error && <p className="catalog-status text-danger" role="alert">{error}</p>}
        {!loading && !error && visibleProducts.length === 0 && (
          <p className="catalog-status">Belum ada produk pada kategori ini.</p>
        )}
        <Row className="catalog-grid g-4">
          {visibleProducts.map((item, index) => (
            <Col key={item.id ?? item.name} xs={12} md={6} lg={4}>
              <Card as="article" className="catalog-card h-100">
                {item.image_url ? (
                  <Card.Img
                    variant="top"
                    className="catalog-card-image"
                    src={item.image_url}
                    alt={item.name}
                  />
                ) : (
                  <div className="catalog-card-image">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </div>
                )}
                <Card.Body className="catalog-card-body">
                  {item.subcategory && (
                    <p className="product-category">{formatSubcategoryLabel(item.subcategory)}</p>
                  )}
                  <Card.Title as="h2">{item.name}</Card.Title>
                  {item.description && (
                    <Card.Text className="catalog-card-detail">{item.description}</Card.Text>
                  )}
                  <div className="catalog-card-footer">
                    <strong>{formatPriceRange(item)}</strong>
                    <Button
                      as="a"
                      href={`https://wa.me/6281315002696?text=${encodeURIComponent(`${orderMessage} ${item.name}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      variant="success"
                      className="whatsapp-button"
                    >
                      <MessageCircle size={16} /> Pesan
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  )
}

export default CatalogPage
