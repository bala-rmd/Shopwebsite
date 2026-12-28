import React, { useState } from 'react';
import { productsData } from '../utils/productsData';
import '../styles/main.css';
import heroBg from '../assets/raja_paints_hero_bg_final_1774365530156.png';
import mapImage from '../assets/map.png';
import aboutComposite from '../assets/about_composite.png';

const Home = () => {
  const [activeBrand, setActiveBrand] = useState('All');
  const [activeCategory, setActiveCategory] = useState('primers'); // Default to primers

  const filteredProducts = productsData.filter(product => {
    const brandMatch = activeBrand === 'All' || product.brand === activeBrand;
    const categoryMatch = product.category === activeCategory;
    return brandMatch && categoryMatch;
  });

  const renderProductCard = (product) => (
    <div key={product.id} className="catalog-card animate fade-up">
      <div className="card-tag-badge">{product.category}</div>
      <div className="catalog-card-image">{product.image}</div>

      <div className="card-content-wrap">
        <span className="card-brand-info">Brand: <strong>{product.brand}</strong></span>
        <h4 className="catalog-card-name">{product.name}</h4>

        <div className="card-feature-icons">
          {product.features.map((f, i) => (
            <span key={i} className="icon-feature">
              <span className="feature-dot">●</span> {f}
            </span>
          ))}
        </div>

        <a href="https://wa.me/918667227324" target="_blank" rel="noopener noreferrer" className="btn-catalog-enquire">
          Enquire Now
        </a>
      </div>
    </div>
  );

  return (
    <>
      <div className="hero-section" id="home" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${heroBg})` }}>
        <div className="hero-content">
          <div className="shop-badge">
            <span className="badge-line"></span>
            <span className="home-text">Raja Paints</span>
            <span className="badge-line"></span>
          </div>

          <h1 className="hero-title">
            Painting Service<br/>Company
          </h1>

          <div className="hero-actions">
          <a href="#shop" className="button btn-primary">Get Started <span><i class="fa-solid fa-arrow-right-long"></i></span></a>
          <a href="#about" className="button btn-secondary">Our Service <span><i class="fa-solid fa-arrow-right-long"></i></span></a>
        </div>
        </div>
        <div className="hero-nav-arrow left">{'<'}</div>
        <div className="hero-nav-arrow right">{'>'}</div>

        <div className="scroll-hint">
          <div className="mouse"></div>
        </div>
      </div>

      <section className="about-section" id="about">
        <div className="about-container">
          <div className="about-content">
            <div className="shop-badge">
              <span className="badge-line"></span>
              <span className="badge-text" style={{ color: 'var(--primary-color)' }}>About Us</span>
              <span className="badge-line"></span>
            </div>
            <h2 className="about-title">Bringing Color to Your World with Professional Quality</h2>
            <p className="about-description">
              Located on the Madurai - Rameswaram Highway, Raja Paints has been a trusted name for over 15 years.
              We take pride in providing expert guidance and high-quality painting solutions for both
              residential and commercial spaces. Whether you're refreshing your home's interior or embarking
              on a large-scale commercial project, our team ensures professional results with affordable
              pricing that fits your budget.
            </p>
            <ul className="about-features">
              <li><span className="feature-icon">✓</span> Premium Quality Materials</li>
              <li><span className="feature-icon">✓</span> Experienced & Skilled Team</li>
              <li><span className="feature-icon">✓</span> On-Time Project Completion</li>
              <li><span className="feature-icon">✓</span> 100% Customer Satisfaction</li>
            </ul>
            
          </div>

          <div className="about-image-wrapper">
            <img src={aboutComposite} alt="Raja Paints Shop" className="about-main-image" />
            <div className="about-experience-badge">
              <span className="experience-years">15+</span>
              <span className="experience-text">Years of<br />Experience</span>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-header">
          <div className="shop-badge">
            <span className="badge-line"></span>
            <span className="badge-text" style={{ color: 'var(--primary-color)' }}>Our Services</span>
            <span className="badge-line"></span>
          </div>
          <h2 className="section-title">Everything You Need for a Perfect Paint Job</h2>
        </div>

        <div className="services-grid container">
          <div className="service-card animate fade-up delay-1">
            <div className="service-icon" >
              <i class="fa-solid fa-fill-drip"></i>
              </div>
            <h3 className="service-card-title">Paint Sales</h3>
            <p className="service-card-text">Premium interior and exterior paints available in thousands of colors.</p>
          </div>

          <div className="service-card animate fade-up delay-2">
            <div className="service-icon">
              <i class="fa-solid fa-palette"></i>
            </div>
            <h3 className="service-card-title">Color Consultation</h3>
            <p className="service-card-text">Can't decide on a shade? Our experts will help you pick the perfect color palette.</p>
          </div>

          <div className="service-card animate fade-up delay-3">
            <div className="service-icon">
             <i class="fa-brands fa-mix"></i>
            </div>
            <h3 className="service-card-title">Custom Mixing</h3>
            <p className="service-card-text">We use advanced mixing technology to match any shade or brand perfectly.</p>
          </div>

          <div className="service-card animate fade-up delay-4">
            <div className="service-icon">
              <i class="fa-solid fa-basket-shopping"></i>
            </div>
            <h3 className="service-card-title">Bulk Orders</h3>
            <p className="service-card-text">Specialized pricing and prioritized support for contractors and large projects.</p>
          </div>

          <div className="service-card animate fade-up delay-5">
            <div className="service-icon">
              <i class="fa-regular fa-truck"></i>
            </div>
            <h3 className="service-card-title">Home Delivery</h3>
            <p className="service-card-text">Fast and reliable delivery across Madurai. We bring the paint to your doorstep.</p>
          </div>
        </div>
      </section>


      <section className="products-catalog-section" id="shop">
        <div className="catalog-container container">
          <div className="section-header">
            <div className="shop-badge">
              <span className="badge-line"></span>
              <span className="badge-text" style={{ color: 'var(--primary-color)' }}>Our Paint Brands</span>
              <span className="badge-line"></span>
            </div>
          </div>

          <div className="catalog-brand-header">
            <div className="brand-display-item">
              <span className="brand-display-name nerolac-text">NEROLAC</span>
              <span className="brand-display-tag">Trusted Quality</span>
            </div>
            <div className="brand-separator"></div>
            <div className="brand-display-item">
              <span className="brand-display-name asianpaints-text">asianpaints</span>
              <span className="brand-display-tag">Premium Finishes</span>
            </div>
          </div>

          <div className="filter-group">
            <div className="brand-tabs-container">
              {['All', 'Nerolac', 'Asian Paints'].map(brand => (
                <button
                  key={brand}
                  className={`brand-tab ${activeBrand === brand ? 'active' : ''}`}
                  onClick={() => setActiveBrand(brand)}
                >
                  {brand}
                </button>
              ))}
            </div>

            <div className="category-tabs-row">
              <button
                className={`category-tab-btn ${activeCategory === 'primers' ? 'active' : ''}`}
                onClick={() => setActiveCategory('primers')}
              >
                Primers
              </button>
              <button
                className={`category-tab-btn ${activeCategory === 'interior' ? 'active' : ''}`}
                onClick={() => setActiveCategory('interior')}
              >
                Interior Paints
              </button>
              <button
                className={`category-tab-btn ${activeCategory === 'exterior' ? 'active' : ''}`}
                onClick={() => setActiveCategory('exterior')}
              >
                Exterior Paints
              </button>
            </div>
          </div>

          <div className="catalog-content">
            <h3 className="category-section-title">
              {activeCategory === 'primers' ? 'Primers & Undercoats' : activeCategory === 'interior' ? 'Interior Wall Finishes' : 'Exterior Protection'}
            </h3>

            <div className="products-list-grid">
              {filteredProducts.map(renderProductCard)}
            </div>
          </div>
        </div>

        <div className="shop-cta animate scale-in delay-2">
          <div className="cta-content">
            <h3 className="cta-title">Need help choosing? Call us now!</h3>
            <p className="cta-trust">"15+ Years Experience"</p>
            <div className="contact-actions-row">
              <button className="action-btn btn-whatsapp">
                <a href="https://wa.me/918667227324" target="_blank" rel="noopener noreferrer">
                  <span className="btn-icon"><i class="fa-brands fa-whatsapp"></i></span> Chat on WhatsApp
                </a>
              </button>
              <button className="action-btn btn-call">
                <a href="tel:+918667227324">
                  <span className="btn-icon"><i class="fa-solid fa-phone"></i></span> Call Now
                </a>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-page-wrapper" id="contact">
        <div className="contact-page-header">
          <div className="shop-badge">
            <span className="badge-line"></span>
            <span className="badge-text" style={{ color: 'var(--secondary-color)' }}>Contact Us</span>
            <span className="badge-line"></span>
          </div>
        </div>

        <div className="contact-page-container">
          <div className="contact-page-top-row">
            <div className="contact-info-col">
              <div className="contact-card animate fade-up delay-1">
                <div className="contact-card-item">
                  <span className="card-icon">
                    <i class="fa-regular fa-building"></i>
                  </span>
                  <span className="card-text bold-text text-primary">Raja Paints</span>
                </div>
                <div className="divider"></div>
                <div className="contact-card-item">
                  <span className="card-icon"><i class="fa-solid fa-map-marker-alt"></i></span>
                  <span className="card-text">Madurai - Rameswaram Hwy, Kadampa Nagar, 
                    Pattinamkathan, Tamil Nadu, 623503.</span>
                </div>
                <div className="divider"></div>
                <div className="contact-card-item">
                  <span className="card-icon"><i class="fa-solid fa-phone"></i></span>
                  <span className="card-text" style={{size:"29px"}}>+91 8667227324 </span>
                </div>
                <div className="divider"></div>
                <div className="contact-card-item">
                  <span className="card-icon"><i class="fa-solid fa-envelope"></i></span>
                  <span className="card-text text-primary">rajapaints@gmail.com</span>
                </div>
              </div>

              <div className="contact-card animate fade-up delay-2">
                <div className="contact-card-item">
                  <span className="card-icon"><i class="fa-solid fa-clock"></i></span>
                  <span className="card-text bold-text">Working Hours</span>
                </div>
                <div className="divider"></div>
                <div className="contact-card-item no-icon">
                  <span className="card-text align-left">Mon - Sat: 9:00 Am - 8:00 Pm</span>
                </div>
                <div className="divider"></div>
                <div className="contact-card-item no-icon">
                  <span className="card-text align-left">Sunday: 9:00 Am - 12.00 Pm</span>
                </div>
              </div>
            </div>

            <div className="contact-form-col animate fade-up delay-3">
              <div className="contact-card form-card">
                <h3 className="form-card-title">Get In Touch</h3>
                <form className="contact-form">
                  <input type="text" placeholder="Your Name" required />
                  <input type="email" placeholder="Your Email" required />
                  <input type="tel" placeholder="Your Phone Number" required />
                  <textarea placeholder="Your Message" rows="5" required></textarea>
                  <button type="submit" className="btn-submit"><span className="btn-icon">
                    <i class="fa-solid fa-comment"></i></span>
                    Send Message
                    </button>
                </form>
              </div>
            </div>
          </div>

          <div className="contact-map-row animate scale-in delay-4">
            <div className="contact-card map-card">
              <div className="map-placeholder">

                <a
                  href="https://maps.app.goo.gl/oJk5woYFBdSxVquE6"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={mapImage}
                    alt="Raja Paints Location Map"
                    className="map-image"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="contact-actions-row animate fade-up delay-5">
            <button className="action-btn btn-whatsapp">
              <a href="https://wa.me/8667227324" target="_blank" rel="noopener noreferrer">
                <span className="btn-icon">
                  <i class="fa-brands fa-whatsapp"></i>
                </span>
                 Chat on WhatsApp
              </a>
            </button>
            <button className="action-btn btn-call">
              <a href="tel:8667227324">
                <span className="btn-icon">
                  <i class="fa-solid fa-phone"></i>
                </span>
                Call Now
              </a>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
