export type CityId = 'all' | 'Kolkata' | 'Mumbai' | 'Bangalore' | 'Darjeeling' | 'Shillong';

export type GuestType =
  | 'All Guests'
  | 'Medical Patients & Family'
  | 'Tourists & Holiday Makers'
  | 'Business Travellers'
  | 'Long Term Travellers';

export type RentalMode = 'daily' | 'monthly';

export type PropertyCategory = 'All' | '2BHK' | '3BHK' | '4BHK' | 'Villa';

export interface Property {
  id: string;
  title: string;
  shortTitle: string;
  city: Exclude<CityId, 'all'>;
  neighborhood: string;
  category: Exclude<PropertyCategory, 'All'>;
  pricePerNight: number;
  monthlyPrice: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  image: string;
  gallery: string[];
  badge?: string;
  featured?: boolean;
  description: string;
  highlights: string[];
  amenities: string[];
  idealFor: Exclude<GuestType, 'All Guests'>[];
  nearbyLandmarks: { name: string; distance: string }[];
  checkIn: string;
  checkOut: string;
}

export interface DestinationInfo {
  id: Exclude<CityId, 'all'>;
  tagline: string;
  staysCount: number;
  startingPrice: number;
  image: string;
  bestFor: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  location: string;
  guestType: Exclude<GuestType, 'All Guests'>;
  stayCity: string;
  rating: number;
  date: string;
  comment: string;
}
