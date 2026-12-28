import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../utils/productsData';
import '../styles/main.css';

const CategoryPage = () => {
  const { type } = useParams();
  const category = productsData[type];

  if (!category) {
    return (
      <div className="container" style={{ padding: '100px 20px', textAlign: 'center' }}>
        <h2>Category Not Found</h2>
        <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', marginTop: '20px' }}>Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="category-page-wrapper">
      <div className="section-header">
        <div className="shop-badge">
          <span className="badge-line"></span>
          <span className="badge-text" style={{ color: 'var(--primary-color)' }}>{category.title}</span>
          <span className="badge-line"></span>
        </div>
        <h2 className="section-title">{category.description}</h2>
      </div>

      <div className="products-grid container">
        {category.products.map((product) => (
          <div key={product.id} className="product-card animate fade-up">
            <div className="product-image-placeholder">{product.image}</div>
            <div className="product-info">
              <h3 className="product-category">{product.name}</h3>
              <p className="product-desc">{product.description.substring(0, 80)}...</p>
              <div className="brand-tags">
                {product.brands.map(brand => (
                  <span key={brand} className="brand-tag">{brand}</span>
                ))}
              </div>
              <Link to={`/product/${product.id}`} className="btn-call-order" style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }}>
                More Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="container" style={{ textAlign: 'center', marginTop: '40px' }}>
        <Link to="/" className="btn btn-secondary" style={{ display: 'inline-flex' }}>
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default CategoryPage;
