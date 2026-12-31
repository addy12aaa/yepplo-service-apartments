import React, { useEffect, useState } from 'react';
import { Phone, Heart, Menu, X, ShoppingBag, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/properties';

interface NavbarProps {
  wishlistCount: number;
  catalogueCount: number;
  onOpenWishlist: () => void;
  onOpenCatalogue: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  wishlistCount,
  catalogueCount,
  onOpenWishlist,
  onOpenCatalogue,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Destinations', href: '#destinations' },
    { label: 'Stays', href: '#stays' },
    { label: 'Our Guests', href: '#guests' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-ivory-200 py-3'
          : 'bg-gradient-to-b from-black/55 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-xl transition-all duration-300 ${
              scrolled
                ? 'bg-emeraldBrand-800 text-white shadow-sm'
                : 'bg-[#D6F5D6] text-emeraldBrand-900 shadow-md'
            }`}
          >
            Y
          </div>
          <div className="leading-tight">
            <span
              className={`block font-display font-semibold text-lg tracking-tight transition-colors ${
                scrolled ? 'text-emeraldBrand-950' : 'text-white'
              }`}
            >
              Yepplo
            </span>
            <span
              className={`block text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                scrolled ? 'text-emeraldBrand-700' : 'text-emeraldBrand-100'
              }`}
            >
              Service Apartments
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-gold-400 ${
                scrolled ? 'text-ink/80 hover:text-emeraldBrand-800' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={onOpenWishlist}
            aria-label="Saved stays"
            className={`relative p-2.5 rounded-full transition-colors ${
              scrolled
                ? 'hover:bg-ivory-100 text-emeraldBrand-900'
                : 'hover:bg-white/15 text-white'
            }`}
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-gold-500 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenCatalogue}
            aria-label="Enquiry bag"
            className={`relative flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold transition-all ${
              scrolled
                ? 'bg-emeraldBrand-50 text-emeraldBrand-900 hover:bg-emeraldBrand-100 border border-emeraldBrand-200'
                : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm border border-white/25'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Shortlist</span>
            {catalogueCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-emeraldBrand-700 text-white text-[11px] font-bold flex items-center justify-center">
                {catalogueCount}
              </span>
            )}
          </button>

          <a
            href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
            className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
              scrolled
                ? 'text-emeraldBrand-900 hover:bg-ivory-100'
                : 'text-white hover:bg-white/15'
            }`}
          >
            <Phone className="w-4 h-4" />
            <span>{BRAND_INFO.phone}</span>
          </a>

          <a
            href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(
              'Hello Yepplo Service Apartments! I would like to enquire about booking a stay.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emeraldBrand-600 hover:bg-emeraldBrand-700 text-white text-sm font-semibold shadow-sm transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className={`lg:hidden p-2 rounded-full transition-colors ${
              scrolled
                ? 'text-emeraldBrand-950 hover:bg-ivory-100'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-ivory-200 shadow-elevated mt-3 mx-3 rounded-2xl overflow-hidden animate-fade-up">
          <div className="p-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-ink hover:bg-emeraldBrand-50 hover:text-emeraldBrand-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="h-px bg-ivory-200 my-2" />
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-ivory-100 text-emeraldBrand-950 font-semibold text-sm"
            >
              <Phone className="w-4 h-4" />
              Call {BRAND_INFO.phone}
            </a>
            <a
              href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(
                'Hello Yepplo Service Apartments! I would like to book a stay.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emeraldBrand-700 text-white font-semibold text-sm mt-1"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp (24×7)
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
