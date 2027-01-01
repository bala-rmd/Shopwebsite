import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SHOP_INFO } from '../utils/shadesData';

const NAV_LINKS = [
  { label: 'Shades', href: '/#home' },
  { label: 'Catalog', href: '/#shop' },
  { label: 'Services', href: '/#services' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

const Header = ({ activeShade }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNavClick = (e, href) => {
    setIsOpen(false);
    if (isHome && href.startsWith('/#')) {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex flex-col items-center px-4 pointer-events-none">
      {/* Centered Floating Pill Navbar */}
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto inline-flex items-center justify-between gap-4 sm:gap-6 px-4 sm:px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-md shadow-lg shadow-black/10 border border-black/10 max-w-full"
      >
        {/* Brand Wordmark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-bold text-base tracking-tight text-zinc-900 whitespace-nowrap"
          onClick={() => setIsOpen(false)}
        >
          <span
            className="w-3 h-3 rounded-full ring-2 ring-black/10 deck-transition shrink-0"
            style={{ backgroundColor: activeShade.hex }}
            aria-hidden="true"
          />
          <span>
            Raja{' '}
            <span className="deck-transition" style={{ color: activeShade.dark ? activeShade.hex : '#18181b' }}>
              Paints
            </span>
          </span>
        </Link>

        <span className="hidden md:block h-4 w-px bg-zinc-200" aria-hidden="true" />

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-5 text-sm font-medium text-zinc-600">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-zinc-950 transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Action CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={SHOP_INFO.phoneHref}
            className="px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-zinc-900 text-white hover:bg-zinc-800 transition-colors whitespace-nowrap"
          >
            Call Now
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="md:hidden w-8 h-8 rounded-full inline-flex items-center justify-center bg-zinc-100 text-zinc-800 hover:bg-zinc-200 transition-colors"
          >
            <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-sm`} />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Pill Card */}
      {isOpen && (
        <div className="pointer-events-auto md:hidden mt-2.5 w-60 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-black/10 p-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block px-3.5 py-2 rounded-xl text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
