import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData, categoryMeta } from '../utils/productsData';
import { getWhatsAppUrl } from '../utils/shadesData';

const CategoryPage = ({ activeShade }) => {
  const { type } = useParams();
  const meta = categoryMeta[type];
  const products = productsData.filter((p) => p.category === type);

  if (!meta) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-32 pb-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-zinc-900">Category Not Found</h2>
        <p className="text-sm text-zinc-600">Please choose Interior, Exterior, or Primers.</p>
        <Link
          to="/"
          className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors"
        >
          &larr; Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <section
        className={`pt-28 pb-12 deck-transition ${activeShade.dark ? 'text-white' : 'text-zinc-900'}`}
        style={{ backgroundColor: activeShade.hex }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-85 hover:opacity-100"
          >
            &larr; Back to Color Deck
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">{meta.title}</h1>
          <p className="text-sm sm:text-base max-w-xl opacity-85">{meta.description}</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <article
              key={product.id}
              className="rounded-2xl border border-zinc-200 bg-white overflow-hidden flex flex-col h-full hover:shadow-lg transition-shadow"
            >
              <Link
                to={`/product/${product.id}`}
                className="h-28 p-3.5 flex flex-col justify-between"
                style={{
                  background: `linear-gradient(145deg, ${product.swatch}, ${activeShade.hex}44)`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/95 text-zinc-900">
                    {product.finish}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-zinc-900/75 text-white">
                    {product.brand}
                  </span>
                </div>
              </Link>

              <div className="p-4 flex-1 flex flex-col gap-3">
                <div>
                  <h2 className="text-base font-bold text-zinc-900">{product.name}</h2>
                  <p className="text-xs text-zinc-600 leading-relaxed mt-1">{product.description}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {product.features.slice(0, 2).map((f) => (
                    <span
                      key={f}
                      className="px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-100 text-zinc-600"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
                  <Link
                    to={`/product/${product.id}`}
                    className="text-xs font-semibold text-zinc-700 hover:text-zinc-950"
                  >
                    Details &rarr;
                  </Link>
                  <a
                    href={getWhatsAppUrl(`Hi Raja Paints! Enquiry about ${product.name} (${product.brand}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full text-xs font-semibold bg-zinc-900 text-white hover:bg-zinc-800"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CategoryPage;
