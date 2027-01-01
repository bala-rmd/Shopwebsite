import React from 'react';
import { Link } from 'react-router-dom';
import { SHOP_INFO, getWhatsAppUrl } from '../utils/shadesData';

const Footer = ({ activeShade }) => {
  const waHref = getWhatsAppUrl(
    `Hi Raja Paints! I'd like to enquire about the shade "${activeShade.name}" (${activeShade.code} - ${activeShade.hex.toUpperCase()}).`
  );

  return (
    <>
      {/* Main Footer */}
      <footer className="bg-zinc-50 border-t border-zinc-200 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-bold text-lg tracking-tight text-zinc-900">
                <span
                  className="w-3 h-3 rounded-full ring-2 ring-black/10 deck-transition"
                  style={{ backgroundColor: activeShade.hex }}
                />
                Raja Paints
              </div>
              <p className="text-sm text-zinc-600 leading-relaxed max-w-sm">
                Trusted residential and commercial paint supplier on the Madurai - Rameswaram Highway for over 15 years.
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900">
                Catalog
              </h3>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>
                  <Link to="/category/interior" className="hover:text-zinc-950 transition-colors">
                    Interior Paints
                  </Link>
                </li>
                <li>
                  <Link to="/category/exterior" className="hover:text-zinc-950 transition-colors">
                    Exterior Paints
                  </Link>
                </li>
                <li>
                  <Link to="/category/primers" className="hover:text-zinc-950 transition-colors">
                    Primers &amp; Sealers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900">
                Store Details
              </h3>
              <ul className="space-y-2 text-sm text-zinc-600">
                <li>{SHOP_INFO.phoneDisplay}</li>
                <li>{SHOP_INFO.email}</li>
                <li>{SHOP_INFO.hoursWeekday}</li>
                <li>{SHOP_INFO.hoursSunday}</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
            <span>&copy; {new Date().getFullYear()} {SHOP_INFO.name}. All rights reserved.</span>
            <span>Authorized Dealer: Asian Paints &middot; Nerolac</span>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Shade & WhatsApp Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-zinc-950/95 backdrop-blur-md text-white border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className="w-5 h-5 rounded-full border-2 border-white/60 shrink-0 deck-transition"
              style={{ backgroundColor: activeShade.hex }}
            />
            <div className="text-xs sm:text-sm truncate">
              <span className="text-zinc-400">Selected: </span>
              <strong className="font-semibold text-white">{activeShade.name}</strong>{' '}
              <span className="font-mono text-zinc-400 hidden sm:inline">
                ({activeShade.isCustom ? activeShade.hex.toUpperCase() : activeShade.code})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={SHOP_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-white/20 text-white hover:bg-white/10 transition-colors"
            >
              <i className="fa-solid fa-phone text-[11px]" />
              Call
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-emerald-400 text-zinc-950 hover:bg-emerald-300 transition-colors"
            >
              <i className="fa-brands fa-whatsapp text-sm" />
              Order Shade on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
