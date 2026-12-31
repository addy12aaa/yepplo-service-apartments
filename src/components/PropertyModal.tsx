import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Star,
  MapPin,
  BedDouble,
  Bath,
  Users,
  Maximize2,
  CheckCircle2,
  MessageCircle,
  Phone,
  Calendar,
  ShieldCheck,
  Clock,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/properties';
import { Property, RentalMode } from '../types';

interface PropertyModalProps {
  property: Property;
  initialCheckIn: string;
  initialCheckOut: string;
  initialGuests: number;
  rentalMode: RentalMode;
  onClose: () => void;
}

export const PropertyModal: React.FC<PropertyModalProps> = ({
  property,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
  rentalMode,
  onClose,
}) => {
  const [activeImg, setActiveImg] = useState(property.image);
  const [mode, setMode] = useState<RentalMode>(rentalMode);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(Math.min(initialGuests, property.maxGuests));
  const [months, setMonths] = useState(1);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const subtotal =
    mode === 'daily' ? nights * property.pricePerNight : months * property.monthlyPrice;
  const serviceFee = 0; // Direct booking benefit!
  const total = subtotal + serviceFee;

  const whatsappMessage = useMemo(() => {
    const lines = [
      `Hello Yepplo Service Apartments!`,
      `I would like to book: *${property.title}* (${property.city})`,
      `Stay Type: ${mode === 'daily' ? `Daily (${nights} night${nights > 1 ? 's' : ''})` : `Monthly (${months} month${months > 1 ? 's' : ''})`}`,
      `Check-in: ${checkIn}`,
      mode === 'daily' ? `Check-out: ${checkOut}` : '',
      `Guests: ${guests}`,
      `Estimated Total: ₹${total.toLocaleString('en-IN')}`,
      guestName ? `Name: ${guestName}` : '',
      guestPhone ? `Phone: ${guestPhone}` : '',
    ].filter(Boolean);
    return encodeURIComponent(lines.join('\n'));
  }, [property, mode, nights, months, checkIn, checkOut, guests, total, guestName, guestPhone]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-5xl max-h-[92vh] rounded-3xl shadow-elevated overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white shadow-md flex items-center justify-center text-ink transition-transform hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1">
          {/* Gallery */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            <div className="lg:col-span-7 bg-ivory-100">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden">
                <img
                  src={activeImg}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                {property.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emeraldBrand-900/90 text-white text-xs font-semibold">
                    {property.badge}
                  </span>
                )}
              </div>
              <div className="flex gap-2 p-3 overflow-x-auto no-scrollbar bg-ivory-50 border-b border-ivory-200">
                {property.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImg(imgUrl)}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      activeImg === imgUrl
                        ? 'border-emeraldBrand-700 shadow-sm'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>

              {/* Property Details */}
              <div className="p-5 sm:p-7 space-y-6 bg-white">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emeraldBrand-700 mb-2">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {property.neighborhood}, {property.city}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-gold-600">
                      <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                      {property.rating} ({property.reviewsCount} reviews)
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-emeraldBrand-950 leading-tight">
                    {property.title}
                  </h2>
                </div>

                {/* Specs Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-ivory-50 border border-ivory-200 rounded-2xl p-3 text-center">
                    <BedDouble className="w-5 h-5 text-emeraldBrand-700 mx-auto mb-1" />
                    <span className="block text-xs font-bold text-ink">{property.bedrooms} Bedrooms</span>
                  </div>
                  <div className="bg-ivory-50 border border-ivory-200 rounded-2xl p-3 text-center">
                    <Bath className="w-5 h-5 text-emeraldBrand-700 mx-auto mb-1" />
                    <span className="block text-xs font-bold text-ink">{property.bathrooms} Bathrooms</span>
                  </div>
                  <div className="bg-ivory-50 border border-ivory-200 rounded-2xl p-3 text-center">
                    <Users className="w-5 h-5 text-emeraldBrand-700 mx-auto mb-1" />
                    <span className="block text-xs font-bold text-ink">Up to {property.maxGuests} Guests</span>
                  </div>
                  <div className="bg-ivory-50 border border-ivory-200 rounded-2xl p-3 text-center">
                    <Maximize2 className="w-5 h-5 text-emeraldBrand-700 mx-auto mb-1" />
                    <span className="block text-xs font-bold text-ink">{property.areaSqFt} sq ft</span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-ink/80 leading-relaxed">
                  {property.description}
                </p>

                {/* Highlights */}
                <div>
                  <h3 className="font-display text-lg font-semibold text-emeraldBrand-950 mb-3">
                    Property Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {property.highlights.map((item) => (
                      <div key={item} className="flex items-start gap-2 text-sm text-ink/80">
                        <CheckCircle2 className="w-4 h-4 text-emeraldBrand-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-display text-lg font-semibold text-emeraldBrand-950 mb-3">
                    Amenities &amp; Facilities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {property.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="px-3 py-1.5 rounded-full bg-emeraldBrand-50 text-emeraldBrand-900 border border-emeraldBrand-100 text-xs font-semibold"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Nearby Landmarks */}
                <div>
                  <h3 className="font-display text-lg font-semibold text-emeraldBrand-950 mb-3">
                    Nearby Landmarks
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {property.nearbyLandmarks.map((lm) => (
                      <div
                        key={lm.name}
                        className="p-3 rounded-2xl bg-ivory-50 border border-ivory-200"
                      >
                        <p className="text-xs font-bold text-emeraldBrand-950">{lm.name}</p>
                        <p className="text-[11px] font-medium text-emeraldBrand-700 mt-0.5">
                          {lm.distance}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Booking Sidebar */}
            <div className="lg:col-span-5 bg-ivory-50 border-t lg:border-t-0 lg:border-l border-ivory-200 p-5 sm:p-7 flex flex-col">
              <div className="bg-white rounded-3xl border border-ivory-200 shadow-soft p-5 sm:p-6 space-y-5 lg:sticky lg:top-6">
                {/* Price Header */}
                <div className="flex items-end justify-between gap-2 pb-4 border-b border-ivory-200">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-emeraldBrand-700">
                      Direct Yepplo Rate
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-3xl font-extrabold text-emeraldBrand-950">
                        ₹
                        {(mode === 'daily'
                          ? property.pricePerNight
                          : property.monthlyPrice
                        ).toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm font-medium text-ink/60">
                        {mode === 'daily' ? '/ night' : '/ month'}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-emeraldBrand-800 bg-emeraldBrand-50 px-2.5 py-1 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                    Zero Fee
                  </div>
                </div>

                {/* Toggle Daily / Monthly */}
                <div className="grid grid-cols-2 bg-ivory-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setMode('daily')}
                    className={`py-2 rounded-lg text-xs font-bold transition-all ${
                      mode === 'daily'
                        ? 'bg-emeraldBrand-800 text-white shadow-sm'
                        : 'text-ink/70'
                    }`}
                  >
                    Daily Basis
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('monthly')}
                    className={`py-2 rounded-lg text-xs font-bold transition-all ${
                      mode === 'monthly'
                        ? 'bg-emeraldBrand-800 text-white shadow-sm'
                        : 'text-ink/70'
                    }`}
                  >
                    Monthly Basis
                  </button>
                </div>

                {!submitted ? (
                  <div className="space-y-3.5">
                    {mode === 'daily' ? (
                      <div className="grid grid-cols-2 gap-2.5">
                        <label className="block bg-ivory-50 border border-ivory-200 rounded-xl p-2.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Check-in
                          </span>
                          <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-ink mt-1 focus:outline-none"
                          />
                        </label>
                        <label className="block bg-ivory-50 border border-ivory-200 rounded-xl p-2.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50 flex items-center gap-1">
                            <Calendar className="w-3 h-3" /> Check-out
                          </span>
                          <input
                            type="date"
                            value={checkOut}
                            min={checkIn}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-ink mt-1 focus:outline-none"
                          />
                        </label>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2.5">
                        <label className="block bg-ivory-50 border border-ivory-200 rounded-xl p-2.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50">
                            Move-in Date
                          </span>
                          <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-ink mt-1 focus:outline-none"
                          />
                        </label>
                        <label className="block bg-ivory-50 border border-ivory-200 rounded-xl p-2.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50">
                            Duration
                          </span>
                          <select
                            value={months}
                            onChange={(e) => setMonths(Number(e.target.value))}
                            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-ink mt-1 focus:outline-none"
                          >
                            {[1, 2, 3, 6, 12].map((m) => (
                              <option key={m} value={m}>
                                {m} {m === 1 ? 'Month' : 'Months'}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>
                    )}

                    <label className="block bg-ivory-50 border border-ivory-200 rounded-xl p-2.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-ink/50">
                        Guests (Max {property.maxGuests})
                      </span>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-transparent text-sm font-semibold text-ink mt-1 focus:outline-none"
                      >
                        {Array.from({ length: property.maxGuests }, (_, i) => i + 1).map(
                          (num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'Guest' : 'Guests'}
                            </option>
                          )
                        )}
                      </select>
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full bg-ivory-50 border border-ivory-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-emeraldBrand-600"
                      />
                      <input
                        type="tel"
                        placeholder="Mobile / WhatsApp"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        className="w-full bg-ivory-50 border border-ivory-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-emeraldBrand-600"
                      />
                    </div>

                    {/* Breakdown */}
                    <div className="bg-emeraldBrand-50/70 border border-emeraldBrand-100 rounded-2xl p-4 space-y-2 text-sm">
                      <div className="flex justify-between text-ink/80">
                        <span>
                          ₹
                          {(mode === 'daily'
                            ? property.pricePerNight
                            : property.monthlyPrice
                          ).toLocaleString('en-IN')}{' '}
                          ×{' '}
                          {mode === 'daily'
                            ? `${nights} night${nights > 1 ? 's' : ''}`
                            : `${months} month${months > 1 ? 's' : ''}`}
                        </span>
                        <span className="font-semibold">
                          ₹{subtotal.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex justify-between text-emeraldBrand-800">
                        <span>Direct Booking / Brokerage</span>
                        <span className="font-bold">FREE</span>
                      </div>
                      <div className="h-px bg-emeraldBrand-200/70 my-1" />
                      <div className="flex justify-between text-base font-extrabold text-emeraldBrand-950">
                        <span>Estimated Total</span>
                        <span>₹{total.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* CTAs */}
                    <button
                      type="button"
                      onClick={() => setSubmitted(true)}
                      className="w-full py-3.5 rounded-xl bg-emeraldBrand-800 hover:bg-emeraldBrand-900 text-white font-bold text-sm shadow-card transition-all"
                    >
                      Request Instant Booking
                    </button>

                    <a
                      href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl bg-[#1DA851] hover:bg-[#178F44] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Book Directly on WhatsApp
                    </a>

                    <a
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                      className="w-full py-2.5 rounded-xl border border-ivory-300 hover:bg-ivory-100 text-emeraldBrand-950 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call 24×7 Desk: {BRAND_INFO.phone}
                    </a>
                  </div>
                ) : (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emeraldBrand-100 text-emeraldBrand-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-emeraldBrand-950">
                      Booking Request Ready!
                    </h3>
                    <p className="text-sm text-ink/70 leading-relaxed">
                      Thank you{guestName ? `, ${guestName}` : ''}! Your stay request for{' '}
                      <strong>{property.shortTitle}</strong> (₹{total.toLocaleString('en-IN')}) is
                      prepared. Send it on WhatsApp for instant confirmation from our 24×7 team.
                    </p>
                    <a
                      href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3.5 rounded-xl bg-[#1DA851] hover:bg-[#178F44] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Confirmation on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-emeraldBrand-700 hover:underline"
                    >
                      Modify dates or guests
                    </button>
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] font-medium text-ink/55 pt-2 border-t border-ivory-200">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emeraldBrand-700" />
                    In {property.checkIn} · Out {property.checkOut}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emeraldBrand-700" />
                    Verified Host
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
