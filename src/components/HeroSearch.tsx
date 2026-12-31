import React from 'react';
import {
  MapPin,
  Calendar,
  Users,
  Search,
  Clock,
  ShieldCheck,
  ChefHat,
  Sparkles,
} from 'lucide-react';
import { BRAND_INFO } from '../data/properties';
import { CityId, RentalMode } from '../types';

interface HeroSearchProps {
  selectedCity: CityId;
  onCityChange: (city: CityId) => void;
  checkIn: string;
  onCheckInChange: (value: string) => void;
  checkOut: string;
  onCheckOutChange: (value: string) => void;
  guests: number;
  onGuestsChange: (value: number) => void;
  rentalMode: RentalMode;
  onRentalModeChange: (mode: RentalMode) => void;
  onSearch: () => void;
}

export const HeroSearch: React.FC<HeroSearchProps> = ({
  selectedCity,
  onCityChange,
  checkIn,
  onCheckInChange,
  checkOut,
  onCheckOutChange,
  guests,
  onGuestsChange,
  rentalMode,
  onRentalModeChange,
  onSearch,
}) => {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] lg:min-h-[88vh] flex flex-col justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Background Image */}
      <img
        src="/images/hero-darjeeling.jpg"
        alt="Yepplo luxury hillside terrace overlooking Darjeeling tea gardens"
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 hero-gradient" />

      {/* Subtle Ambient Glow */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-ivory-50 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl animate-fade-up">
          {/* Open 24 Hours Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs sm:text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open 24 Hours</span>
            <span className="text-white/40">•</span>
            <span>Daily &amp; Monthly Rentals</span>
            <span className="hidden sm:inline text-white/40">•</span>
            <span className="hidden sm:inline text-gold-400 font-semibold">5 Prime Cities</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-semibold text-white leading-[1.08] tracking-tight mb-5">
            Your Private <span className="italic text-[#F2D399]">Home Away</span>
            <br />
            From Home Across India
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-white/90 max-w-2xl leading-relaxed mb-8">
            Fully furnished 2BHK, 3BHK, 4BHK serviced apartments &amp; private villas with equipped
            kitchens in <strong className="font-semibold text-white">Kolkata, Mumbai, Bangalore, Darjeeling &amp; Shillong</strong>.
          </p>
        </div>

        {/* Floating Search Widget */}
        <div className="glass-panel rounded-3xl shadow-elevated border border-white/60 p-3 sm:p-4 max-w-5xl animate-fade-up">
          {/* Top Mode Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 mb-3 border-b border-ivory-200/80">
            <div className="inline-flex bg-ivory-100 p-1 rounded-full">
              <button
                type="button"
                onClick={() => onRentalModeChange('daily')}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  rentalMode === 'daily'
                    ? 'bg-emeraldBrand-800 text-white shadow-sm'
                    : 'text-ink/70 hover:text-emeraldBrand-900'
                }`}
              >
                Daily Rental
              </button>
              <button
                type="button"
                onClick={() => onRentalModeChange('monthly')}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  rentalMode === 'monthly'
                    ? 'bg-emeraldBrand-800 text-white shadow-sm'
                    : 'text-ink/70 hover:text-emeraldBrand-900'
                }`}
              >
                Monthly Stay
                <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-gold-500 text-white">
                  Save 35%
                </span>
              </button>
            </div>

            <p className="text-xs font-medium text-emeraldBrand-800 hidden sm:flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              Direct booking · Zero brokerage · Instant WhatsApp confirmation
            </p>
          </div>

          {/* Search Grid */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3"
          >
            {/* Destination */}
            <label className="lg:col-span-3 flex items-center gap-3 bg-white hover:bg-ivory-50 border border-ivory-200 rounded-2xl px-4 py-3 cursor-pointer transition-colors">
              <MapPin className="w-5 h-5 text-emeraldBrand-700 shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Location
                </span>
                <select
                  value={selectedCity}
                  onChange={(e) => onCityChange(e.target.value as CityId)}
                  className="w-full bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
                >
                  <option value="all">All 5 Cities</option>
                  {BRAND_INFO.cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            {/* Check-in */}
            <label className="lg:col-span-3 flex items-center gap-3 bg-white hover:bg-ivory-50 border border-ivory-200 rounded-2xl px-4 py-3 cursor-pointer transition-colors">
              <Calendar className="w-5 h-5 text-emeraldBrand-700 shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Check-in
                </span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => onCheckInChange(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-ink focus:outline-none"
                />
              </div>
            </label>

            {/* Check-out */}
            <label className="lg:col-span-2 flex items-center gap-3 bg-white hover:bg-ivory-50 border border-ivory-200 rounded-2xl px-4 py-3 cursor-pointer transition-colors">
              <Calendar className="w-5 h-5 text-emeraldBrand-700 shrink-0 hidden xl:block" />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Check-out
                </span>
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => onCheckOutChange(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-ink focus:outline-none"
                />
              </div>
            </label>

            {/* Guests */}
            <label className="lg:col-span-2 flex items-center gap-3 bg-white hover:bg-ivory-50 border border-ivory-200 rounded-2xl px-4 py-3 cursor-pointer transition-colors">
              <Users className="w-5 h-5 text-emeraldBrand-700 shrink-0" />
              <div className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-ink/50">
                  Guests
                </span>
                <select
                  value={guests}
                  onChange={(e) => onGuestsChange(Number(e.target.value))}
                  className="w-full bg-transparent text-sm font-semibold text-ink focus:outline-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </label>

            {/* Search CTA */}
            <div className="lg:col-span-2 flex">
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-emeraldBrand-800 hover:bg-emeraldBrand-900 active:scale-[0.98] text-white font-semibold text-sm rounded-2xl px-5 py-3.5 shadow-card transition-all"
              >
                <Search className="w-4 h-4" />
                <span>Explore Stays</span>
              </button>
            </div>
          </form>
        </div>

        {/* Hero Trust Strip */}
        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 text-white/90 text-xs sm:text-sm font-medium">
          <div className="flex items-center gap-2">
            <ChefHat className="w-4 h-4 text-[#F2D399]" />
            <span>Private Equipped Kitchen</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#F2D399]" />
            <span>24×7 Check-in &amp; Support</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F2D399]" />
            <span>Verified &amp; Sanitized Homes</span>
          </div>
        </div>
      </div>
    </section>
  );
};
