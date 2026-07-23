export type PageView = 
  | 'home' 
  | 'services' 
  | 'portfolio' 
  | 'pricing' 
  | 'about' 
  | 'studio' 
  | 'dashboard' 
  | 'admin' 
  | 'contact' 
  | 'careers' 
  | 'blog' 
  | 'privacy' 
  | 'terms';

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  priceStarting: number;
  deliveryTime: string;
  iconName: string;
  imageUrl: string;
  features: string[];
  popularTag?: string;
  model3DType?: 'drone' | 'reels' | 'camera' | 'printer' | 'ai-lens' | 'corporate-light' | 'wedding-ring' | 'events-stage';
  modelSubtitle?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Wedding' | 'Corporate' | 'Birthday' | 'Fashion' | 'Drone' | 'Events';
  location: string;
  client: string;
  imageUrl: string;
  beforeAiUrl?: string;
  camera: string;
  lens: string;
  iso: string;
  shutter: string;
  deliveredTime: string;
  photoCount: number;
  featured?: boolean;
  aiTags?: string[];
  tags?: string[];
  lightingStyle?: string;
  mood?: string;
  resolution?: string;
  recommendedFor?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  companyOrEvent: string;
  avatarUrl: string;
  rating: number;
  comment: string;
  videoThumbUrl?: string;
  verifiedEvent: string;
}

export interface PricingTier {
  id: string;
  name: string;
  tagline: string;
  price: number;
  billingPeriod: string;
  isPopular?: boolean;
  features: string[];
  ctaText: string;
  category?: string;
  badgeTag?: string;
  iconName?: string;
}

export interface AddOnItem {
  id: string;
  title: string;
  price: number;
  iconName: string;
  description: string;
}

export interface Photographer {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experienceYears: number;
  shootsCompleted: number;
  avatarUrl: string;
  portfolioSamples: string[];
  availableLocations: string[];
  gear: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Delivery' | 'Smart Gallery & Speed' | 'Booking & Payment';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  content: string;
}

export interface BookingData {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventType: string;
  date: string;
  timeSlot: string;
  location: string;
  photographerName: string;
  packageTier: string;
  totalPrice: number;
  status: 'Confirmed' | 'In Progress' | 'Delivered' | 'Pending';
  invoiceId: string;
  createdAt: string;
  galleryUrl: string;
  qrCodeUrl: string;
  photosDelivered?: number;
  revisionsRequested?: number;
}
