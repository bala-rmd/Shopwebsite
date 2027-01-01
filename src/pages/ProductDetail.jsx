import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productsData } from '../utils/productsData';
import { SHOP_INFO, getWhatsAppUrl } from '../utils/shadesData';

const ProductDetail = ({ activeShade }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = productsData.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900">Product Not Found</h2>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800"
        >
          &larr; Go Back
        </button>
      </div>
    );
  }

  const waHref = getWhatsAppUrl(
    `Hi Raja Paints! I'd like pricing and availability for ${product.name} (${product.brand}) in shade ${activeShade.name} (${activeShade.code}).`
  );

  return (
    <div className="min-h-screen bg-zinc-50 pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-zinc-950 transition-colors"
        >
          &larr; Back
        </button>

        <div className="rounded-3xl bg-white border border-zinc-200 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
          {/* Swatch Visual Panel */}
          <div
            className="md:col-span-5 min-h-[260px] p-6 flex flex-col justify-between deck-transition"
            style={{
              background: `linear-gradient(145deg, ${product.swatch}, ${activeShade.hex}77)`,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-zinc-900 shadow-sm">
                {product.finish}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-zinc-900/80 text-white">
                {product.brand}
              </span>
            </div>

            <div className="rounded-2xl bg-white/90 backdrop-blur-sm p-4 space-y-1">
              <div className="text-xs font-medium text-zinc-500">Previewed with Deck Shade</div>
              <div className="flex items-center gap-2">
                <span
                  className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: activeShade.hex }}
                />
                <span className="text-sm font-bold text-zinc-900">
                  {activeShade.name} ({activeShade.code})
                </span>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={`/category/${product.category}`}
                  className="text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-900 capitalize"
                >
                  {product.category}
                </Link>
                <span className="text-zinc-300">&middot;</span>
                <span className="text-xs font-semibold text-zinc-700">{product.brand}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">
                {product.name}
              </h1>

              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {product.description}
              </p>

              <div className="pt-2 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Key Features
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-sm font-medium text-zinc-800"
                    >
                      <span
                        className="w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] shrink-0"
                        style={{
                          backgroundColor: activeShade.hex,
                          color: activeShade.dark ? '#fff' : '#18181b',
                        }}
                      >
                        <i className="fa-solid fa-check" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-100">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                <i className="fa-brands fa-whatsapp text-base" />
                Enquire on WhatsApp
              </a>
              <a
                href={SHOP_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-zinc-300 text-zinc-900 hover:bg-zinc-100 transition-colors"
              >
                <i className="fa-solid fa-phone text-xs" />
                Call Store
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
