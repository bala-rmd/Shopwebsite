import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../utils/productsData';
import { SHOP_INFO, getWhatsAppUrl } from '../utils/shadesData';
import ColorWheelPad from '../components/ColorWheelPad';
import mapImage from '../assets/map.png';
import aboutComposite from '../assets/about_composite.png';

const SERVICES = [
  {
    num: '01',
    icon: 'fa-solid fa-fill-drip',
    tag: 'Retail',
    title: 'Paint Sales',
    text: 'Premium interior and exterior paints available in thousands of ready shades.',
  },
  {
    num: '02',
    icon: 'fa-solid fa-palette',
    tag: 'Advisory',
    title: 'Color Consultation',
    text: "Can't decide on a shade? Our experts help you pair wall, trim, and accent tones.",
  },
  {
    num: '03',
    icon: 'fa-solid fa-droplet',
    tag: 'Precision',
    title: 'Custom Mixing',
    text: 'Advanced computerized tinting to match any shade card or brand perfectly.',
  },
  {
    num: '04',
    icon: 'fa-solid fa-boxes-stacked',
    tag: 'Contractors',
    title: 'Bulk Orders',
    text: 'Specialized pricing and prioritized stock for contractors and large projects.',
  },
  {
    num: '05',
    icon: 'fa-solid fa-truck',
    tag: 'Logistics',
    title: 'Home Delivery',
    text: 'Fast and reliable delivery across Madurai and Rameswaram Highway.',
  },
];

const CATEGORIES = [
  { key: 'all', label: 'All Paints' },
  { key: 'interior', label: 'Interior' },
  { key: 'exterior', label: 'Exterior' },
  { key: 'primers', label: 'Primers' },
];

const Home = ({ activeShade, recentShades, onSelectShade }) => {
  const [activeBrand, setActiveBrand] = useState('All');
  const [activeCategory, setActiveCategory] = useState('interior');
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });

  const filteredProducts = productsData.filter((product) => {
    const brandMatch = activeBrand === 'All' || product.brand === activeBrand;
    const categoryMatch = activeCategory === 'all' || product.category === activeCategory;
    return brandMatch && categoryMatch;
  });

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const msg = [
      `Hi Raja Paints! Enquiry from website:`,
      `Name: ${formState.name}`,
      `Phone: ${formState.phone}`,
      formState.email ? `Email: ${formState.email}` : null,
      `Preferred Shade: ${activeShade.name} (${activeShade.code})`,
      `Message: ${formState.message}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(getWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  const heroTextClass = activeShade.dark ? 'text-white' : 'text-zinc-900';
  const heroSubClass = activeShade.dark ? 'text-white/80' : 'text-zinc-800/75';
  const chipBgClass = activeShade.dark ? 'bg-black/20 text-white' : 'bg-black/10 text-zinc-900';

  return (
    <div className="bg-white text-zinc-900">
      {/* ===================================================
          1. COLOR DECK HERO (Ambient Swatch Wash + 7-Shade Fan)
      =================================================== */}
      <section
        id="home"
        className={`deck-transition pt-28 pb-12 sm:pt-32 sm:pb-16 ${heroTextClass}`}
        style={{ backgroundColor: activeShade.hex }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Centered Hero Copy */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium backdrop-blur-sm ${chipBgClass}`}
            >
              <span>{activeShade.code}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{activeShade.room}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{activeShade.hex.toUpperCase()}</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.04]">
              {activeShade.name}
            </h1>

            <p className={`text-sm sm:text-base max-w-lg mx-auto leading-relaxed ${heroSubClass}`}>
              Tap any shade card below to tint the showroom live. Freshly mixed{' '}
              <strong>Asian Paints</strong> &amp; <strong>Nerolac</strong> finishes from{' '}
              <strong>Raja Paints</strong>.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="#shop"
                className={`px-6 py-2.5 rounded-full text-sm font-semibold shadow-sm transition-transform hover:-translate-y-0.5 ${
                  activeShade.dark
                    ? 'bg-white text-zinc-900 hover:bg-zinc-100'
                    : 'bg-zinc-900 text-white hover:bg-zinc-800'
                }`}
              >
                Explore Catalog
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hi Raja Paints! I'm interested in the shade "${activeShade.name}" (${activeShade.code}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                  activeShade.dark
                    ? 'border-white/40 text-white hover:bg-white/15'
                    : 'border-zinc-900/30 text-zinc-900 hover:bg-zinc-900/10'
                }`}
              >
                Ask Shade Price
              </a>
            </div>
          </div>

          {/* Interactive 24-Shade Deck + Color Wheel Pad */}
          <ColorWheelPad
            activeShade={activeShade}
            recentShades={recentShades}
            onSelectShade={onSelectShade}
          />
          <p className={`text-center text-xs font-medium ${heroSubClass}`}>
            {activeShade.brand} &middot; Trusted for 15+ years on Madurai - Rameswaram Hwy
          </p>
        </div>
      </section>

      {/* ===================================================
          2. AUTHORIZED BRANDS STRIP
      =================================================== */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500 sm:text-left">
              Authorized Paint Dealer
            </div>
            <div className="flex items-center justify-center gap-2.5 sm:border-l sm:border-zinc-200">
              <span className="text-lg font-extrabold tracking-widest text-[#512285]">
                asianpaints
              </span>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                Premium
              </span>
            </div>
            <div className="flex items-center justify-center sm:justify-end gap-2.5 sm:border-l sm:border-zinc-200">
              <span className="text-lg font-extrabold tracking-widest text-[#c8102e]">
                NEROLAC
              </span>
              <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
                Trusted
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          3. 4-COLUMN VISUAL TILE CATALOG
      =================================================== */}
      <section id="shop" className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header & Filters */}
          <div className="flex flex-col gap-5 pb-6 border-b border-zinc-200">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Paint Catalog
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 mt-1">
                  Popular Finishes in This Tone
                </h2>
              </div>
              <span className="text-xs font-medium text-zinc-500 tabular-nums">
                Showing {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Brand Pills */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-zinc-100 border border-zinc-200">
                {['All', 'Asian Paints', 'Nerolac'].map((brand) => {
                  const active = activeBrand === brand;
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => setActiveBrand(brand)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        active
                          ? 'bg-zinc-900 text-white shadow-sm'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>

              {/* Category Pills */}
              <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-zinc-100 border border-zinc-200">
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.key;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => setActiveCategory(cat.key)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        active
                          ? 'bg-white text-zinc-900 shadow-sm'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4-Column Tile Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-10 text-center text-sm text-zinc-500">
              No paints match the selected brand and category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden flex flex-col h-full hover:shadow-xl hover:shadow-black/5 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Visual Swatch Header tinted gently by active deck shade */}
                  <Link
                    to={`/product/${product.id}`}
                    className="h-28 p-3.5 flex flex-col justify-between relative deck-transition"
                    style={{
                      background: `linear-gradient(145deg, ${product.swatch}, ${activeShade.hex}55)`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/95 text-zinc-900 shadow-sm">
                        {product.finish}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-zinc-900/75 text-white">
                        {product.brand === 'Asian Paints' ? 'AP' : 'NR'}
                      </span>
                    </div>
                    <div className="w-10 h-1 rounded-full bg-black/15" />
                  </Link>

                  {/* Tile Body */}
                  <div className="p-4 flex-1 flex flex-col gap-3">
                    <div>
                      <div className="text-xs font-medium text-zinc-500">{product.brand}</div>
                      <Link
                        to={`/product/${product.id}`}
                        className="text-base font-bold text-zinc-900 group-hover:underline decoration-zinc-300 underline-offset-4 leading-snug block mt-0.5"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-zinc-600 leading-relaxed mt-1.5 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-auto">
                      {product.features.slice(0, 2).map((feature) => (
                        <span
                          key={feature}
                          className="px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-100 text-zinc-600"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                      <Link
                        to={`/product/${product.id}`}
                        className="text-xs font-semibold text-zinc-600 hover:text-zinc-950 transition-colors"
                      >
                        Details &rarr;
                      </Link>
                      <a
                        href={getWhatsAppUrl(
                          `Hi Raja Paints! I'd like to enquire about ${product.name} (${product.brand}) in shade ${activeShade.name} (${activeShade.code}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-full text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================
          4. SERVICES (Balanced 3x2 Grid)
      =================================================== */}
      <section id="services" className="py-16 sm:py-20 bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Our Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 mt-1">
                Everything You Need for a Perfect Paint Job
              </h2>
            </div>
            <p className="text-sm text-zinc-600 max-w-xs">
              Complete support from shade consultation to fast doorstep delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <article
                key={service.num}
                className="rounded-2xl bg-white border border-zinc-200 p-6 flex flex-col gap-3 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-10 h-10 rounded-xl inline-flex items-center justify-center text-sm deck-transition"
                    style={{
                      backgroundColor: `${activeShade.hex}22`,
                      color: activeShade.dark ? activeShade.hex : '#18181b',
                    }}
                  >
                    <i className={service.icon} />
                  </span>
                  <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                    {service.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-zinc-900 mt-1">{service.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed flex-1">{service.text}</p>
              </article>
            ))}

            {/* 6th Balanced CTA Tile tinted by active shade */}
            <article
              className={`rounded-2xl p-6 flex flex-col justify-between gap-5 deck-transition ${heroTextClass}`}
              style={{ backgroundColor: activeShade.hex }}
            >
              <div className="space-y-2">
                <span className={`text-xs font-bold uppercase tracking-widest ${heroSubClass}`}>
                  Need Advice?
                </span>
                <h3 className="text-xl font-extrabold leading-snug">
                  Not sure how many litres you need?
                </h3>
                <p className={`text-sm leading-relaxed ${heroSubClass}`}>
                  Share your room size and we&apos;ll send an accurate estimate right away.
                </p>
              </div>
              <a
                href="#contact"
                className={`self-start px-5 py-2.5 rounded-full text-xs font-bold transition-colors ${
                  activeShade.dark
                    ? 'bg-white text-zinc-900 hover:bg-zinc-100'
                    : 'bg-zinc-900 text-white hover:bg-zinc-800'
                }`}
              >
                Ask an Expert
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ===================================================
          5. ABOUT SECTION
      =================================================== */}
      <section id="about" className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                About Us
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 leading-tight">
                Bringing Color to Your World with Professional Quality
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                Located on the Madurai - Rameswaram Highway, Raja Paints has been a trusted name for
                over 15 years. We provide expert guidance and high-quality painting solutions for
                both residential and commercial spaces at prices that fit your budget.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Premium Quality Materials',
                  'Experienced & Skilled Team',
                  'On-Time Project Completion',
                  '100% Customer Satisfaction',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm font-semibold text-zinc-800"
                  >
                    <span
                      className="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs shrink-0 deck-transition"
                      style={{
                        backgroundColor: activeShade.hex,
                        color: activeShade.dark ? '#ffffff' : '#18181b',
                      }}
                    >
                      <i className="fa-solid fa-check text-[10px]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 relative">
              <img
                src={aboutComposite}
                alt="Raja Paints showroom"
                className="w-full aspect-[4/3] object-cover rounded-3xl shadow-xl border border-zinc-200"
              />
              <div
                className={`absolute -bottom-5 left-5 sm:left-6 rounded-2xl px-5 py-4 shadow-xl border-4 border-white deck-transition ${heroTextClass}`}
                style={{ backgroundColor: activeShade.hex }}
              >
                <div className="text-3xl font-extrabold leading-none">15+</div>
                <div className={`text-xs font-semibold uppercase tracking-wider mt-1 ${heroSubClass}`}>
                  Years Experience
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          6. CONTACT, QUOTE & MAP (Equal-Baseline Row)
      =================================================== */}
      <section id="contact" className="py-16 sm:py-20 bg-zinc-50 border-t border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Showroom Info */}
            <div className="lg:col-span-5 rounded-3xl bg-white border border-zinc-200 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                    Visit Showroom
                  </span>
                  <h2 className="text-2xl font-extrabold text-zinc-900 mt-1">{SHOP_INFO.name}</h2>
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="pb-4 border-b border-zinc-100">
                    <dt className="font-semibold text-zinc-900 flex items-center gap-2">
                      <i className="fa-solid fa-location-dot text-zinc-400 w-4" />
                      Address
                    </dt>
                    <dd className="text-zinc-600 mt-1 pl-6 leading-relaxed">{SHOP_INFO.address}</dd>
                  </div>
                  <div className="pb-4 border-b border-zinc-100">
                    <dt className="font-semibold text-zinc-900 flex items-center gap-2">
                      <i className="fa-solid fa-clock text-zinc-400 w-4" />
                      Working Hours
                    </dt>
                    <dd className="text-zinc-600 mt-1 pl-6 space-y-0.5 tabular-nums">
                      <div>{SHOP_INFO.hoursWeekday}</div>
                      <div>{SHOP_INFO.hoursSunday}</div>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-zinc-900 flex items-center gap-2">
                      <i className="fa-solid fa-phone text-zinc-400 w-4" />
                      Direct Contact
                    </dt>
                    <dd className="text-zinc-600 mt-1 pl-6 space-y-0.5 tabular-nums">
                      <div>{SHOP_INFO.phoneDisplay}</div>
                      <div>{SHOP_INFO.email}</div>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={getWhatsAppUrl(`Hi Raja Paints! I'd like to talk about paint options.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 h-11 rounded-full text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                >
                  <i className="fa-brands fa-whatsapp text-base" />
                  WhatsApp
                </a>
                <a
                  href={SHOP_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 h-11 rounded-full text-xs sm:text-sm font-semibold border border-zinc-300 text-zinc-900 hover:bg-zinc-100 transition-colors"
                >
                  <i className="fa-solid fa-phone text-xs" />
                  Call Store
                </a>
              </div>
            </div>

            {/* Quote Form */}
            <form
              onSubmit={handleQuoteSubmit}
              className="lg:col-span-7 rounded-3xl bg-white border border-zinc-200 p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                      Quick Estimate
                    </span>
                    <h2 className="text-2xl font-extrabold text-zinc-900 mt-1">Get In Touch</h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: activeShade.hex }}
                    />
                    Includes {activeShade.name}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-zinc-50 border border-zinc-200 text-sm outline-none focus:bg-white focus:border-zinc-900 transition-colors"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Your Phone Number"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-zinc-50 border border-zinc-200 text-sm outline-none focus:bg-white focus:border-zinc-900 transition-colors"
                  />
                </div>

                <input
                  type="email"
                  placeholder="Your Email (Optional)"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full h-11 px-4 rounded-xl bg-zinc-50 border border-zinc-200 text-sm outline-none focus:bg-white focus:border-zinc-900 transition-colors"
                />

                <textarea
                  rows="4"
                  required
                  placeholder="Room size, brand preference (Asian Paints / Nerolac), or shade you need..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-sm outline-none resize-none focus:bg-white focus:border-zinc-900 transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-zinc-500">
                  Opens WhatsApp with your details pre-filled.
                </span>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-full text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors inline-flex items-center gap-2"
                >
                  <i className="fa-solid fa-paper-plane text-xs" />
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Clickable Store Location Map */}
          <a
            href={SHOP_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-3xl overflow-hidden border border-zinc-200 bg-white p-2 shadow-sm hover:shadow-md transition-shadow"
          >
            <img
              src={mapImage}
              alt="Raja Paints Location Map on Madurai - Rameswaram Highway"
              className="w-full h-64 sm:h-80 object-cover rounded-2xl"
            />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
