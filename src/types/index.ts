export type Language = 'uz' | 'ru' | 'en';

export type UserRole = 'tourist' | 'agency' | 'admin';

export type AgencyStatus = 'approved' | 'pending' | 'rejected';

export interface UserAccount {
  id: string;
  role: 'tourist' | 'agency';
  name: string;
  email: string;
  password: string;
  phone: string;
  agencyId?: string;
  createdAt: string;
}

export type LocalizedText = {
  uz: string;
  ru: string;
  en: string;
};

export type LocalizedList = {
  uz: string[];
  ru: string[];
  en: string[];
};

export interface Agency {
  id: string;
  name: string;
  city: string;
  description: LocalizedText;
  licenseNumber: string;
  licenseIssuedAt: string;
  licenseFileName: string;
  status: AgencyStatus;
  rating: number;
  reviewCount: number;
  foundedYear: number;
  phone: string;
  telegram: string;
  accentColor: string;
}

export interface Tour {
  id: string;
  agencyId: string;
  title: LocalizedText;
  departureCity: string;
  destination: string;
  category: 'beach' | 'pilgrimage' | 'city' | 'domestic' | 'mountains';
  priceUSD: number;
  durationDays: number;
  validUntil: string; // YYYY-MM-DD
  included: LocalizedList;
  excluded: LocalizedList;
  highlights: LocalizedList;
  imageUrl: string;
  seatsLeft: number;
  createdAt: string;
}

export interface Inquiry {
  id: string;
  tourId: string;
  agencyId: string;
  touristName: string;
  touristEmail?: string;
  touristPhone: string;
  travelersCount: number;
  preferredDate: string;
  message: string;
  status: 'pending' | 'replied' | 'confirmed';
  agencyReply?: string;
  createdAt: string; // ISO string
  repliedAt?: string;
}

export interface Review {
  id: string;
  agencyId: string;
  tourId: string;
  inquiryId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  status: 'published' | 'flagged' | 'hidden';
}

export interface Complaint {
  id: string;
  agencyId: string;
  authorName: string;
  reason: string;
  details: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: LocalizedText;
  target: string;
  timestamp: string;
}
