import React, { useEffect } from 'react';
import { X, Trash2, MessageCircle, ArrowRight, Heart, ShoppingBag } from 'lucide-react';
import { BRAND_INFO } from '../data/properties';
import { Property, RentalMode } from '../types';

interface SideDrawerProps {
  isOpen: boolean;
  mode: 'wishlist' | 'catalogue';
  properties: Property[];
  rentalMode: RentalMode;
  onClose: () => void;
  onRemove: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export const SideDrawer: React.FC<SideDrawerProps> = ({
  isOpen,
  mode,
  properties,
  rentalMode,
  onClose,
  onRemove,
  onSelectProperty,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isWishlist = mode === 'wishlist';
  const totalEstimate = properties.reduce(
    (sum, p) => sum + (rentalMode === 'daily' ? p.pricePerNight : p.monthlyPrice),
    0
  );

  const waText = encodeURIComponent(
    `Hello Yepplo Service Apartments!\nI am interested in these shortlisted stays:\n${properties
      .map(
        (p, i) =>
          `${i + 1}. ${p.title} (${p.city}) - ₹${(rentalMode === 'daily'
            ? p.pricePerNight
            : p.monthlyPrice
          ).toLocaleString('en-IN')}/${rentalMode === 'daily' ? 'night' : 'month'}`
      )
      .join('\n')}\nPlease share availability & best direct rate.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={isWishlist ? 'Saved Stays' : 'Enquiry Shortlist'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-elevated flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-ivory-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {isWishlist ? (
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            ) : (
              <ShoppingBag className="w-5 h-5 text-emeraldBrand-800" />
            )}
            <div>
              <h2 className="font-display text-xl font-semibold text-emeraldBrand-950">
                {isWishlist ? 'Saved Stays' : 'Enquiry Shortlist'}
              </h2>
              <p className="text-xs text-ink/55">
                {properties.length} {properties.length === 1 ? 'property' : 'properties'} selected
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-full hover:bg-ivory-100 flex items-center justify-center text-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {properties.length === 0 ? (
            <div className="text-center py-16 px-4">
              <div className="w-14 h-14 rounded-full bg-ivory-100 flex items-center justify-center mx-auto mb-4 text-emeraldBrand-700">
                {isWishlist ? <Heart className="w-6 h-6" /> : <ShoppingBag className="w-6 h-6" />}
              </div>
              <h3 className="font-display text-lg font-semibold text-emeraldBrand-950 mb-1">
                {isWishlist ? 'No saved stays yet' : 'Your shortlist is empty'}
              </h3>
              <p className="text-sm text-ink/60">
                {isWishlist
                  ? 'Tap the heart icon on any apartment or villa to keep it here for later.'
                  : 'Tap the + button on any listing to add it to your WhatsApp enquiry shortlist.'}
              </p>
            </div>
          ) : (
            properties.map((p) => (
              <div
                key={p.id}
                className="flex gap-3 p-3 rounded-2xl border border-ivory-200 bg-ivory-50/60 hover:border-emeraldBrand-200 transition-colors"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 cursor-pointer"
                  onClick={() => {
                    onClose();
                    onSelectProperty(p);
                  }}
                />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProperty(p);
                      }}
                      className="text-left text-sm font-bold text-emeraldBrand-950 hover:text-emeraldBrand-700 line-clamp-1"
                    >
                      {p.title}
                    </button>
                    <p className="text-xs text-ink/55">{p.city} · {p.category}</p>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-extrabold text-emeraldBrand-900">
                      ₹
                      {(rentalMode === 'daily'
                        ? p.pricePerNight
                        : p.monthlyPrice
                      ).toLocaleString('en-IN')}
                      <span className="text-[11px] font-medium text-ink/55">
                        /{rentalMode === 'daily' ? 'nt' : 'mo'}
                      </span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProperty(p);
                        }}
                        className="p-1.5 rounded-lg bg-white border border-ivory-200 text-emeraldBrand-800 hover:bg-emeraldBrand-50"
                        title="View property"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        className="p-1.5 rounded-lg bg-white border border-ivory-200 text-rose-500 hover:bg-rose-50"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {properties.length > 0 && (
          <div className="p-5 border-t border-ivory-200 bg-ivory-50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink/70 font-medium">
                Combined {rentalMode === 'daily' ? 'per night' : 'per month'}
              </span>
              <span className="text-lg font-extrabold text-emeraldBrand-950">
                ₹{totalEstimate.toLocaleString('en-IN')}
              </span>
            </div>
            <a
              href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-[#1DA851] hover:bg-[#178F44] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Send Enquiry on WhatsApp
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
