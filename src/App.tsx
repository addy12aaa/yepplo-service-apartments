import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MapPin,
  Star,
  Phone,
  Mail,
  Globe,
  Clock,
  MessageCircle,
  ChefHat,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Stethoscope,
  Compass,
  Briefcase,
  Home,
  SlidersHorizontal,
  HeartHandshake,
  CalendarCheck,
  Building2,
  Share2,
  Search,
  X,
} from 'lucide-react';
import {
  AMENITY_HIGHLIGHTS,
  BRAND_INFO,
  DESTINATIONS,
  GUEST_CATEGORIES,
  PROPERTIES,
  REVIEWS,
} from './data/properties';
import {
  CityId,
  GuestType,
  Property,
  PropertyCategory,
  RentalMode,
} from './types';
import { Navbar } from './components/Navbar';
import { HeroSearch } from './components/HeroSearch';
import { PropertyCard } from './components/PropertyCard';
import { PropertyModal } from './components/PropertyModal';
import { SideDrawer } from './components/SideDrawer';
import { FaqSection } from './components/FaqSection';

function formatDateOffset(daysFromNow: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return d.toISOString().split('T')[0];
}

const GUEST_ICONS: Record<Exclude<GuestType, 'All Guests'>, React.ReactNode> = {
  'Medical Patients & Family': <Stethoscope className="w-6 h-6" />,
  'Tourists & Holiday Makers': <Compass className="w-6 h-6" />,
  'Business Travellers': <Briefcase className="w-6 h-6" />,
  'Long Term Travellers': <Home className="w-6 h-6" />,
};

export function App() {
  const staysRef = useRef<HTMLElement | null>(null);

  // Search & Filter state
  const [selectedCity, setSelectedCity] = useState<CityId>('all');
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>('All');
  const [selectedGuestType, setSelectedGuestType] = useState<GuestType>('All Guests');
  const [rentalMode, setRentalMode] = useState<RentalMode>('daily');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [checkIn, setCheckIn] = useState<string>(formatDateOffset(2));
  const [checkOut, setCheckOut] = useState<string>(formatDateOffset(5));
  const [guests, setGuests] = useState<number>(2);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Interactive UI state (persisted in localStorage)
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('yepplo_wishlist');
      return saved ? JSON.parse(saved) : ['darjeeling-majestic-4bhk'];
    } catch {
      return ['darjeeling-majestic-4bhk'];
    }
  });
  const [catalogueIds, setCatalogueIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('yepplo_shortlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState<'wishlist' | 'catalogue'>('catalogue');
  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  useEffect(() => {
    try {
      localStorage.setItem('yepplo_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('yepplo_shortlist', JSON.stringify(catalogueIds));
    } catch {
      // Ignore storage errors
    }
  }, [catalogueIds]);

  // Enquiry form state
  const [inqName, setInqName] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqCity, setInqCity] = useState<string>('Kolkata');
  const [inqNotes, setInqNotes] = useState('');
  const [inqSent, setInqSent] = useState(false);

  const filteredProperties = useMemo(() => {
    const result = PROPERTIES.filter((p) => {
      if (selectedCity !== 'all' && p.city !== selectedCity) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (
        selectedGuestType !== 'All Guests' &&
        !p.idealFor.includes(selectedGuestType)
      ) {
        return false;
      }
      if (p.maxGuests < guests && selectedCity !== 'all') return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const haystack = `${p.title} ${p.city} ${p.neighborhood} ${p.category} ${p.description} ${p.amenities.join(' ')}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...result];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) =>
        rentalMode === 'daily'
          ? a.pricePerNight - b.pricePerNight
          : a.monthlyPrice - b.monthlyPrice
      );
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) =>
        rentalMode === 'daily'
          ? b.pricePerNight - a.pricePerNight
          : b.monthlyPrice - a.monthlyPrice
      );
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [selectedCity, selectedCategory, selectedGuestType, guests, sortBy, rentalMode, searchQuery]);

  const toggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved stays' : 'Saved to your wishlist');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const toggleCatalogue = (id: string) => {
    setCatalogueIds((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists ? 'Removed from shortlist' : 'Added to WhatsApp enquiry shortlist'
      );
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const scrollToStays = () => {
    staysRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDestinationClick = (city: CityId) => {
    setSelectedCity(city);
    setSelectedGuestType('All Guests');
    setSelectedCategory('All');
    setTimeout(scrollToStays, 80);
  };

  const handleGuestCategoryClick = (guestType: Exclude<GuestType, 'All Guests'>) => {
    setSelectedGuestType(guestType);
    setSelectedCity('all');
    setSelectedCategory('All');
    setTimeout(scrollToStays, 80);
  };

  const handleShare = async () => {
    const shareText = `${BRAND_INFO.fullName} — Private furnished apartments & villas in Kolkata, Mumbai, Bangalore, Darjeeling & Shillong. Call/WhatsApp: ${BRAND_INFO.phone}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: BRAND_INFO.fullName,
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    navigator.clipboard?.writeText(`${shareText} ${window.location.href}`);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const resetFilters = () => {
    setSelectedCity('all');
    setSelectedCategory('All');
    setSelectedGuestType('All Guests');
    setGuests(2);
    setSortBy('featured');
    setSearchQuery('');
  };

  const drawerProperties = useMemo(() => {
    const ids = drawerMode === 'wishlist' ? wishlistIds : catalogueIds;
    return PROPERTIES.filter((p) => ids.includes(p.id));
  }, [drawerMode, wishlistIds, catalogueIds]);

  const enquiryWaLink = useMemo(() => {
    const msg = [
      'Hello Yepplo Service Apartments & Holiday Home!',
      `Name: ${inqName || 'Guest'}`,
      `Phone: ${inqPhone || 'Not provided'}`,
      `Preferred City: ${inqCity}`,
      `Stay Type: ${rentalMode === 'daily' ? 'Daily Rental' : 'Monthly Rental'}`,
      inqNotes ? `Requirement: ${inqNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
  }, [inqName, inqPhone, inqCity, rentalMode, inqNotes]);

  return (
    <div className="min-h-screen bg-ivory-50 text-ink flex flex-col">
      {/* Navigation */}
      <Navbar
        wishlistCount={wishlistIds.length}
        catalogueCount={catalogueIds.length}
        onOpenWishlist={() => {
          setDrawerMode('wishlist');
          setDrawerOpen(true);
        }}
        onOpenCatalogue={() => {
          setDrawerMode('catalogue');
          setDrawerOpen(true);
        }}
      />

      <main className="flex-1">
        {/* HERO & BOOKING SEARCH */}
        <HeroSearch
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
          checkIn={checkIn}
          onCheckInChange={setCheckIn}
          checkOut={checkOut}
          onCheckOutChange={setCheckOut}
          guests={guests}
          onGuestsChange={setGuests}
          rentalMode={rentalMode}
          onRentalModeChange={setRentalMode}
          onSearch={scrollToStays}
        />

        {/* TRUST METRICS STRIP */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {[
              { icon: Building2, value: '22+', label: 'Private Furnished Homes' },
              { icon: MapPin, value: '5 Cities', label: 'Kolkata · Mumbai · BLR · Hills' },
              { icon: Star, value: '4.92 / 5', label: 'Average Guest Rating' },
              { icon: Clock, value: '24 × 7', label: 'Live Support & Check-In' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-ivory-200 shadow-soft flex items-center gap-3.5"
              >
                <div className="w-11 h-11 rounded-2xl bg-emeraldBrand-50 text-emeraldBrand-800 flex items-center justify-center shrink-0">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-emeraldBrand-950 leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[11px] sm:text-xs font-medium text-ink/60 mt-1">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* DESTINATIONS SECTION */}
        <section id="destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emeraldBrand-700 mb-2">
                <Compass className="w-3.5 h-3.5" />
                Explore India with Yepplo
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-emeraldBrand-950">
                Handpicked Stays in 5 Prime Cities
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleDestinationClick('all')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emeraldBrand-800 hover:text-emeraldBrand-600 transition-colors"
            >
              <span>View all cities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {DESTINATIONS.map((dest) => {
              const isActive = selectedCity === dest.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleDestinationClick(dest.id)}
                  className={`group relative h-72 rounded-3xl overflow-hidden text-left shadow-soft transition-all duration-300 ${
                    isActive
                      ? 'ring-4 ring-emeraldBrand-700 shadow-elevated -translate-y-1'
                      : 'hover:-translate-y-1 hover:shadow-card'
                  }`}
                >
                  <img
                    src={dest.image}
                    alt={`${dest.id} serviced apartments`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emeraldBrand-950/90 via-emeraldBrand-950/30 to-transparent" />
                  <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold text-emeraldBrand-900">
                    {dest.staysCount} Homes
                  </div>
                  <div className="absolute bottom-4 inset-x-4 text-white">
                    <h3 className="font-display text-2xl font-semibold leading-tight">
                      {dest.id}
                    </h3>
                    <p className="text-xs text-white/80 mt-1 line-clamp-2">{dest.tagline}</p>
                    <p className="text-xs font-bold text-[#F2D399] mt-2">
                      From ₹{dest.startingPrice.toLocaleString('en-IN')}/night
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* FEATURED CATALOGUE & FILTERS */}
        <section
          id="stays"
          ref={staysRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 scroll-mt-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emeraldBrand-700 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                Live Catalogue
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-emeraldBrand-950">
                Featured Apartments &amp; Holiday Villas
              </h2>
              <p className="text-sm sm:text-base text-ink/65 mt-2 max-w-2xl">
                Every Yepplo home includes a private equipped kitchen, spotless bedding, and 24-hour
                assistance. Tap <strong>+</strong> to shortlist multiple homes for group booking.
              </p>
            </div>

            {/* Daily / Monthly Switch */}
            <div className="flex items-center gap-3 self-start lg:self-end">
              <div className="inline-flex bg-ivory-200/70 p-1 rounded-full border border-ivory-300">
                <button
                  type="button"
                  onClick={() => setRentalMode('daily')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    rentalMode === 'daily'
                      ? 'bg-emeraldBrand-800 text-white shadow-sm'
                      : 'text-ink/70 hover:text-emeraldBrand-900'
                  }`}
                >
                  Daily Rate
                </button>
                <button
                  type="button"
                  onClick={() => setRentalMode('monthly')}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    rentalMode === 'monthly'
                      ? 'bg-emeraldBrand-800 text-white shadow-sm'
                      : 'text-ink/70 hover:text-emeraldBrand-900'
                  }`}
                >
                  Monthly Rate
                </button>
              </div>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-ivory-300 hover:border-emeraldBrand-400 text-xs font-bold text-emeraldBrand-900 transition-colors"
                title="Share Yepplo Catalogue"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedShare ? 'Copied!' : 'Share'}</span>
              </button>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="bg-white rounded-3xl border border-ivory-200 shadow-soft p-4 mb-8 space-y-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-emeraldBrand-700 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by area, hospital, landmark or stay type (e.g. Ruby, Salt Lake, Mall Road, Villa)..."
                className="w-full pl-11 pr-10 py-2.5 rounded-2xl bg-ivory-50 border border-ivory-200 text-sm text-ink placeholder:text-ink/45 focus:outline-none focus:border-emeraldBrand-600 focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-ivory-200 text-ink/60"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* City Chips */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 xl:pb-0">
              {(['all', ...BRAND_INFO.cities] as CityId[]).map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCity === city
                      ? 'bg-emeraldBrand-800 text-white shadow-sm'
                      : 'bg-ivory-100 text-ink/75 hover:bg-emeraldBrand-50 hover:text-emeraldBrand-900'
                  }`}
                >
                  {city === 'all' ? 'All Cities' : city}
                </button>
              ))}
            </div>

            {/* Category & Sort Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 bg-ivory-50 border border-ivory-200 rounded-full px-3 py-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-emeraldBrand-700" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as PropertyCategory)}
                  className="bg-transparent text-xs font-bold text-ink focus:outline-none cursor-pointer"
                >
                  <option value="All">All Types</option>
                  <option value="2BHK">2BHK Apt</option>
                  <option value="3BHK">3BHK Apt</option>
                  <option value="4BHK">4BHK Apt</option>
                  <option value="Villa">Private Villa</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-ivory-50 border border-ivory-200 rounded-full px-3 py-1.5">
                <HeartHandshake className="w-3.5 h-3.5 text-emeraldBrand-700" />
                <select
                  value={selectedGuestType}
                  onChange={(e) => setSelectedGuestType(e.target.value as GuestType)}
                  className="bg-transparent text-xs font-bold text-ink focus:outline-none cursor-pointer"
                >
                  <option value="All Guests">All Guest Types</option>
                  <option value="Medical Patients & Family">Medical Patients &amp; Family</option>
                  <option value="Tourists & Holiday Makers">Tourists &amp; Holiday Makers</option>
                  <option value="Business Travellers">Business Travellers</option>
                  <option value="Long Term Travellers">Long Term Travellers</option>
                </select>
              </div>

              <div className="flex items-center gap-1.5 bg-ivory-50 border border-ivory-200 rounded-full px-3 py-1.5">
                <span className="text-[11px] font-semibold text-ink/50">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as 'featured' | 'price-asc' | 'price-desc' | 'rating'
                    )
                  }
                  className="bg-transparent text-xs font-bold text-ink focus:outline-none cursor-pointer"
                >
                  <option value="featured">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>
            </div>
          </div>

          {/* Active Results Count */}
          <div className="flex items-center justify-between mb-5 text-xs sm:text-sm">
            <p className="text-ink/65 font-medium">
              Showing <strong className="text-emeraldBrand-950">{filteredProperties.length}</strong>{' '}
              {filteredProperties.length === 1 ? 'stay' : 'stays'}
              {selectedCity !== 'all' ? ` in ${selectedCity}` : ''}
              {selectedGuestType !== 'All Guests' ? ` · Ideal for ${selectedGuestType}` : ''}
            </p>
            {(selectedCity !== 'all' ||
              selectedCategory !== 'All' ||
              selectedGuestType !== 'All Guests') && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-bold text-emeraldBrand-800 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Property Grid */}
          {filteredProperties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  rentalMode={rentalMode}
                  isWishlisted={wishlistIds.includes(property.id)}
                  isInCatalogue={catalogueIds.includes(property.id)}
                  onToggleWishlist={toggleWishlist}
                  onToggleCatalogue={toggleCatalogue}
                  onSelect={(p) => setActiveProperty(p)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-ivory-200 p-12 text-center shadow-soft">
              <p className="font-display text-2xl font-semibold text-emeraldBrand-950 mb-2">
                No exact match for these filters
              </p>
              <p className="text-sm text-ink/65 mb-6 max-w-md mx-auto">
                We have additional unlisted 2BHK, 3BHK &amp; villa options available through our 24×7
                booking desk. Reset filters or chat with us directly on WhatsApp.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3 rounded-full bg-emeraldBrand-800 text-white text-sm font-bold"
                >
                  Show All Homes
                </button>
                <a
                  href={`https://wa.me/${BRAND_INFO.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#1DA851] text-white text-sm font-bold inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          )}
        </section>

        {/* OUR GUESTS SECTION */}
        <section
          id="guests"
          className="bg-emeraldBrand-950 text-white py-20 relative overflow-hidden"
        >
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emeraldBrand-700/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-2xl mb-12">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F2D399] mb-2">
                Our Guests
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                Thoughtfully Crafted for Every Kind of Traveller
              </h2>
              <p className="text-white/75 text-sm sm:text-base mt-3 leading-relaxed">
                Whether you are travelling for medical care, a Himalayan family holiday, a corporate
                project, or an extended relocation—Yepplo gives you comfort just like your own home.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {GUEST_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className={`rounded-3xl p-6 bg-gradient-to-br ${cat.accent} border border-white/10 hover:border-gold-400/50 transition-all flex flex-col`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#F2D399] flex items-center justify-center mb-5">
                    {GUEST_ICONS[cat.title]}
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-1">{cat.title}</h3>
                  <p className="text-xs font-semibold text-emeraldBrand-200 mb-3">
                    {cat.subtitle}
                  </p>
                  <p className="text-sm text-white/75 leading-relaxed mb-5 flex-1">
                    {cat.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {cat.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-center gap-2 text-xs text-white/90 font-medium"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F2D399] shrink-0" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => handleGuestCategoryClick(cat.title)}
                    className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-emeraldBrand-950 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <span>Explore matching stays</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* KITCHEN & AMENITIES SPOTLIGHT */}
        <section id="amenities" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative">
              <div className="rounded-3xl overflow-hidden shadow-elevated border border-ivory-200">
                <img
                  src="/images/amenity-kitchen.jpg"
                  alt="Spotless fully equipped Yepplo private apartment kitchen"
                  className="w-full aspect-[4/3] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="hidden sm:flex items-center gap-3 bg-white rounded-2xl shadow-card border border-ivory-200 px-5 py-3.5 absolute -bottom-6 -right-6 max-w-xs">
                <div className="w-11 h-11 rounded-xl bg-emeraldBrand-800 text-white flex items-center justify-center shrink-0">
                  <ChefHat className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-emeraldBrand-950">Cook Just Like Home</p>
                  <p className="text-xs text-ink/60">Ideal for kids, seniors &amp; special diets</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:pl-6 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emeraldBrand-700 mb-2">
                  Why Guests Love Yepplo
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-emeraldBrand-950 leading-tight">
                  Hotel Convenience Meets the Warmth of Your Own House
                </h2>
                <p className="text-sm sm:text-base text-ink/70 mt-3 leading-relaxed">
                  Unlike cramped hotel rooms, Yepplo offers full 2BHK, 3BHK, 4BHK apartments and
                  private villas with complete privacy, equipped kitchens, and flexible daily or
                  monthly plans.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {AMENITY_HIGHLIGHTS.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-5 border border-ivory-200 shadow-soft"
                  >
                    <ShieldCheck className="w-5 h-5 text-emeraldBrand-700 mb-2.5" />
                    <h3 className="font-bold text-sm text-emeraldBrand-950 mb-1">{item.title}</h3>
                    <p className="text-xs text-ink/65 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* REVIEWS SECTION */}
        <section id="reviews" className="bg-ivory-100/80 border-y border-ivory-200 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-emeraldBrand-700 mb-2">
                <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                Verified Guest Stories
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-emeraldBrand-950">
                Loved by Families, Tourists &amp; Executives
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-ivory-200 shadow-soft flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-gold-500 text-gold-500"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-ink/80 leading-relaxed italic mb-6">
                      “{review.comment}”
                    </p>
                  </div>
                  <div className="pt-4 border-t border-ivory-200 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-emeraldBrand-950">{review.name}</p>
                      <p className="text-xs text-ink/55">
                        {review.location} · Stayed in {review.stayCity}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emeraldBrand-50 text-emeraldBrand-800 text-[10px] font-bold shrink-0">
                      {review.guestType.split(' ')[0]}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <FaqSection />

        {/* CONTACT & QUICK ENQUIRY */}
        <section id="contact" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="bg-white rounded-[32px] shadow-elevated border border-ivory-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5 bg-emeraldBrand-900 text-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold mb-5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {BRAND_INFO.hours}
                </div>
                <h2 className="font-display text-3xl font-semibold leading-tight mb-3">
                  Let’s Plan Your Perfect Stay
                </h2>
                <p className="text-sm text-white/75 leading-relaxed mb-8">
                  Need a custom family package, hospital-nearby 2BHK, or discounted monthly corporate
                  apartment? Reach our direct desk anytime.
                </p>

                <div className="space-y-4 text-sm">
                  <a
                    href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3.5 text-white/90 hover:text-[#F2D399] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-white/55">
                        Call / WhatsApp (24×7)
                      </span>
                      <span className="font-bold">{BRAND_INFO.phone}</span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="flex items-center gap-3.5 text-white/90 hover:text-[#F2D399] transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-wider text-white/55">
                        Email
                      </span>
                      <span className="font-bold break-all">{BRAND_INFO.email}</span>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 text-white/90">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <span className="block text-[11px] uppercase tracking-wider text-white/55">
                        Official Websites
                      </span>
                      {BRAND_INFO.websites.map((site) => (
                        <a
                          key={site}
                          href={site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block font-semibold text-xs sm:text-sm hover:text-[#F2D399] underline decoration-white/30"
                        >
                          {site.replace('https://', '')}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-white/15 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D6F5D6] text-emeraldBrand-950 font-display font-bold text-lg flex items-center justify-center shrink-0">
                  Y
                </div>
                <div>
                  <p className="font-display font-semibold text-sm">{BRAND_INFO.fullName}</p>
                  <p className="text-[11px] text-white/60">Verified Business Account · Est. India</p>
                </div>
              </div>
            </div>

            {/* Right Callback Form */}
            <div className="lg:col-span-7 p-8 sm:p-10">
              {!inqSent ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInqSent(true);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-emeraldBrand-700">
                      Fast Callback &amp; Quote
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-emeraldBrand-950 mt-1">
                      Request Availability in 2 Minutes
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-ink/70 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma"
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        className="w-full rounded-xl bg-ivory-50 border border-ivory-200 px-4 py-3 text-sm focus:outline-none focus:border-emeraldBrand-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-ink/70 mb-1.5">
                        WhatsApp / Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        className="w-full rounded-xl bg-ivory-50 border border-ivory-200 px-4 py-3 text-sm focus:outline-none focus:border-emeraldBrand-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-ink/70 mb-1.5">
                        Preferred City
                      </label>
                      <select
                        value={inqCity}
                        onChange={(e) => setInqCity(e.target.value)}
                        className="w-full rounded-xl bg-ivory-50 border border-ivory-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-emeraldBrand-600"
                      >
                        {BRAND_INFO.cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-ink/70 mb-1.5">
                        Stay Duration
                      </label>
                      <select
                        value={rentalMode}
                        onChange={(e) => setRentalMode(e.target.value as RentalMode)}
                        className="w-full rounded-xl bg-ivory-50 border border-ivory-200 px-4 py-3 text-sm font-medium focus:outline-none focus:border-emeraldBrand-600"
                      >
                        <option value="daily">Daily Rental Basis</option>
                        <option value="monthly">Monthly Rental Basis</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ink/70 mb-1.5">
                      Special Requirements (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Need a 2BHK near Ruby Hospital with lift & kitchen for 10 days..."
                      value={inqNotes}
                      onChange={(e) => setInqNotes(e.target.value)}
                      className="w-full rounded-xl bg-ivory-50 border border-ivory-200 px-4 py-3 text-sm focus:outline-none focus:border-emeraldBrand-600 resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      className="flex-1 py-3.5 px-6 rounded-xl bg-emeraldBrand-800 hover:bg-emeraldBrand-900 text-white font-bold text-sm shadow-card transition-all inline-flex items-center justify-center gap-2"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      Submit Enquiry
                    </button>
                    <a
                      href={enquiryWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 px-6 rounded-xl bg-[#1DA851] hover:bg-[#178F44] text-white font-bold text-sm transition-all inline-flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send via WhatsApp
                    </a>
                  </div>
                </form>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emeraldBrand-100 text-emeraldBrand-700 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-emeraldBrand-950">
                    Enquiry Received!
                  </h3>
                  <p className="text-sm text-ink/70 max-w-md leading-relaxed">
                    Thank you, <strong>{inqName}</strong>! Our 24×7 desk will reach out regarding
                    stays in <strong>{inqCity}</strong>. For fastest response, tap below to send
                    directly on WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center pt-2">
                    <a
                      href={enquiryWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-[#1DA851] hover:bg-[#178F44] text-white font-bold text-sm inline-flex items-center gap-2 shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Open WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setInqSent(false)}
                      className="px-5 py-3 rounded-xl border border-ivory-300 text-sm font-bold text-emeraldBrand-950 hover:bg-ivory-100"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-emeraldBrand-950 text-white/80 border-t border-white/10 pb-20 sm:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D6F5D6] text-emeraldBrand-950 font-display font-bold text-lg flex items-center justify-center">
              Y
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">{BRAND_INFO.fullName}</p>
              <p className="text-xs text-white/60">
                Kolkata · Mumbai · Bangalore · Darjeeling · Shillong
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
            <a href="#destinations" className="hover:text-[#F2D399]">Destinations</a>
            <a href="#stays" className="hover:text-[#F2D399]">Stays Catalogue</a>
            <a href="#guests" className="hover:text-[#F2D399]">Our Guests</a>
            <a href="#amenities" className="hover:text-[#F2D399]">Amenities</a>
            <a href="#contact" className="hover:text-[#F2D399]">Contact 24×7</a>
          </div>

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Yepplo Service Apartments. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating 24x7 WhatsApp Button (Desktop/Tablet) */}
      <a
        href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(
          'Hello Yepplo Service Apartments! I want to check room availability.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden sm:flex fixed bottom-4 right-4 z-40 group items-center gap-2 bg-[#1DA851] hover:bg-[#178F44] text-white p-3.5 lg:pl-4 lg:pr-5 lg:py-3 rounded-full shadow-elevated transition-all hover:scale-105"
      >
        <MessageCircle className="w-5 h-5 fill-white/15" />
        <span className="text-sm font-bold hidden lg:inline">Chat 24×7</span>
      </a>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-ivory-200 px-3 py-2.5 flex items-center gap-2 shadow-[0_-8px_24px_-12px_rgba(7,39,24,0.18)]">
        <a
          href={`tel:${BRAND_INFO.phone.replace(/\s+/g, '')}`}
          className="flex-1 py-2.5 rounded-xl bg-ivory-100 text-emeraldBrand-950 text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Phone className="w-4 h-4" />
          Call 24×7
        </a>
        <a
          href="#stays"
          className="flex-1 py-2.5 rounded-xl bg-emeraldBrand-800 text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Search className="w-4 h-4" />
          Stays
        </a>
        <a
          href={`https://wa.me/${BRAND_INFO.phoneRaw}?text=${encodeURIComponent(
            'Hello Yepplo Service Apartments! I want to check room availability.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 rounded-xl bg-[#1DA851] text-white text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>

      {/* Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-emeraldBrand-950 text-white text-xs sm:text-sm font-semibold shadow-elevated flex items-center gap-2 animate-fade-up border border-white/10"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Property Detail & Booking Modal */}
      {activeProperty && (
        <PropertyModal
          property={activeProperty}
          initialCheckIn={checkIn}
          initialCheckOut={checkOut}
          initialGuests={guests}
          rentalMode={rentalMode}
          onClose={() => setActiveProperty(null)}
        />
      )}

      {/* Wishlist / Shortlist Drawer */}
      <SideDrawer
        isOpen={drawerOpen}
        mode={drawerMode}
        properties={drawerProperties}
        rentalMode={rentalMode}
        onClose={() => setDrawerOpen(false)}
        onRemove={(id) =>
          drawerMode === 'wishlist' ? toggleWishlist(id) : toggleCatalogue(id)
        }
        onSelectProperty={(p) => setActiveProperty(p)}
      />
    </div>
  );
}

export default App;
