export type ServiceCategory = 'coiffure' | 'ongles' | 'soins';

export interface Service {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  /** Price in FCFA, or null to display "Sur demande". */
  price: number | null;
}

export interface GalleryImage {
  src: string;
  alt: string;
  category: ServiceCategory;
}

export interface Testimonial {
  author: string;
  text: string;
  rating: number;
}

export interface SocialLinks {
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
}

export interface DayHours {
  /** 0 = dimanche … 6 = samedi */
  day: number;
  label: string;
  /** null when closed that day */
  opens: string | null;
  closes: string | null;
}

export interface OpeningHoursSpec {
  dayOfWeek: string[];
  opens: string;
  closes: string;
}
