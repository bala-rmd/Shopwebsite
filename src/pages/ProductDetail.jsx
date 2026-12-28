import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productsData } from '../utils/productsData';
import '../styles/main.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the product in all categories
  let product = null;
  Object.keys(productsData).forEach(cat => {
    const found = productsData[cat].products.find(p => p.id === id);
    if (found) product = found;
  });

  if (!product) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Product Not Found</h2>
        <button onClick={() => navigate(-1)} className="btn btn-primary" style={{ display: 'inline-flex', marginTop: '20px' }}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn-back">
          ← Back
        </button>

        <div className="product-detail-layout">
          <div className="product-detail-image animate fade-left">
            <div className="detail-placeholder">
              {product.image}
              <span className="placeholder-note">Specific Product Image Goes Here</span>
            </div>
            <div className="brand-availability">
              <p>Available Brands:</p>
              <div className="brand-logos">
                {product.brands.map(brand => (
                  <span key={brand} className="brand-logo-text">{brand}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="product-detail-content animate fade-right">
            <div className="shop-badge">
              <span className="badge-line"></span>
              <span className="badge-text" style={{ color: 'var(--primary-color)' }}>Product Detail</span>
              <span className="badge-line"></span>
            </div>
            <h1 className="detail-title">{product.name}</h1>
            <p className="detail-full-description">{product.description}</p>

            <div className="detail-features-section">
              <h3>Key Features</h3>
              <ul className="detail-features-list">
                {product.features.map((feature, index) => (
                  <li key={index}><span className="check-icon">✓</span> {feature}</li>
                ))}
              </ul>
            </div>

            <div className="detail-actions">
              <button className="btn btn-primary">
                ENQUIRE NOW <span>→</span>
              </button>
              <a href="https://wa.me/918667227324" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                WHATSAPP <span>💬</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
