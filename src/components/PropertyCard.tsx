import React from 'react';
import {
  Star,
  MapPin,
  BedDouble,
  Users,
  Heart,
  Plus,
  Check,
  ChefHat,
  ArrowUpRight,
} from 'lucide-react';
import { Property, RentalMode } from '../types';

interface PropertyCardProps {
  property: Property;
  rentalMode: RentalMode;
  isWishlisted: boolean;
  isInCatalogue: boolean;
  onToggleWishlist: (id: string) => void;
  onToggleCatalogue: (id: string) => void;
  onSelect: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  rentalMode,
  isWishlisted,
  isInCatalogue,
  onToggleWishlist,
  onToggleCatalogue,
  onSelect,
}) => {
  const displayPrice =
    rentalMode === 'daily' ? property.pricePerNight : property.monthlyPrice;
  const priceSuffix = rentalMode === 'daily' ? '/ night' : '/ month';

  const savingsPct =
    rentalMode === 'monthly'
      ? Math.round(
          ((property.pricePerNight * 30 - property.monthlyPrice) /
            (property.pricePerNight * 30)) *
            100
        )
      : property.originalPrice
      ? Math.round(
          ((property.originalPrice - property.pricePerNight) /
            property.originalPrice) *
            100
        )
      : 0;

  return (
    <article className="group bg-white rounded-3xl overflow-hidden border border-ivory-200 hover:border-emeraldBrand-200 shadow-soft hover:shadow-card transition-all duration-300 flex flex-col">
      {/* Image Area */}
      <div
        onClick={() => onSelect(property)}
        className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-ivory-100"
      >
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {property.badge && (
              <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-emeraldBrand-900 text-[11px] font-bold shadow-sm">
                {property.badge}
              </span>
            )}
            <span className="px-2.5 py-1 rounded-full bg-emeraldBrand-900/85 backdrop-blur-sm text-white text-[11px] font-semibold">
              {property.category}
            </span>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(property.id);
            }}
            aria-label={isWishlisted ? 'Remove from saved' : 'Save stay'}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
              isWishlisted
                ? 'bg-rose-500 text-white shadow-md scale-105'
                : 'bg-white/85 text-ink hover:bg-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Bottom Overlay */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
          <span className="inline-flex items-center gap-1 text-xs font-semibold bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
            <MapPin className="w-3.5 h-3.5 text-[#F2D399]" />
            {property.city}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-bold bg-white/95 text-ink px-2.5 py-1 rounded-full shadow-sm">
            <Star className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
            {property.rating.toFixed(2)}
            <span className="font-normal text-ink/55">({property.reviewsCount})</span>
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <button
            type="button"
            onClick={() => onSelect(property)}
            className="text-left group/title"
          >
            <h3 className="font-display text-lg font-semibold text-emeraldBrand-950 group-hover/title:text-emeraldBrand-700 leading-snug transition-colors line-clamp-2">
              {property.title}
            </h3>
          </button>
        </div>

        <p className="text-xs font-medium text-ink/55 mb-3">
          {property.neighborhood} · {property.areaSqFt.toLocaleString('en-IN')} sq ft
        </p>

        <p className="text-sm text-ink/70 line-clamp-2 leading-relaxed mb-4">
          {property.description}
        </p>

        {/* Key Specs */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-emeraldBrand-900 bg-ivory-50 border border-ivory-200/80 rounded-2xl px-3 py-2.5 mb-4">
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-emeraldBrand-700" />
            {property.bedrooms} Bed
          </span>
          <span className="text-ivory-300">|</span>
          <span className="inline-flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-emeraldBrand-700" />
            Up to {property.maxGuests}
          </span>
          <span className="text-ivory-300">|</span>
          <span className="inline-flex items-center gap-1.5">
            <ChefHat className="w-3.5 h-3.5 text-emeraldBrand-700" />
            Kitchen
          </span>
        </div>

        {/* Footer Price & Actions */}
        <div className="mt-auto pt-3 border-t border-ivory-200 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-emeraldBrand-950">
                ₹{displayPrice.toLocaleString('en-IN')}
              </span>
              <span className="text-xs font-medium text-ink/55">{priceSuffix}</span>
            </div>
            {savingsPct > 0 && (
              <span className="inline-block text-[11px] font-semibold text-emeraldBrand-700">
                {rentalMode === 'monthly'
                  ? `Save ${savingsPct}% on monthly plan`
                  : `Was ₹${property.originalPrice?.toLocaleString('en-IN')} · ${savingsPct}% off`}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Catalogue Quick-Add Button (+) matching WhatsApp Catalogue UX */}
            <button
              type="button"
              onClick={() => onToggleCatalogue(property.id)}
              title={
                isInCatalogue ? 'Added to shortlist' : 'Add to enquiry shortlist'
              }
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${
                isInCatalogue
                  ? 'bg-emeraldBrand-800 border-emeraldBrand-800 text-white'
                  : 'bg-white border-ivory-300 text-emeraldBrand-900 hover:border-emeraldBrand-600 hover:bg-emeraldBrand-50'
              }`}
            >
              {isInCatalogue ? (
                <Check className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSelect(property)}
              className="inline-flex items-center gap-1 px-4 h-10 rounded-xl bg-emeraldBrand-800 hover:bg-emeraldBrand-900 text-white text-xs sm:text-sm font-semibold transition-all shadow-sm"
            >
              <span>Book Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
