import { ServiceItem, PortfolioItem, Testimonial, PricingTier, AddOnItem, Photographer, FAQItem, BlogPost } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'instant-photoshoot',
    title: 'Instant Professional Photoshoots',
    category: 'Portrait & Lifestyle',
    shortDesc: 'On-demand studio & outdoor photo sessions with instant live color grading and mobile preview.',
    fullDesc: 'Experience hyper-fast professional shoots with our master creators. Real-time tethering allows you to view color-graded 45MP photos directly on an iPad or smartphone as we shoot.',
    priceStarting: 15000,
    deliveryTime: '15 Minutes',
    iconName: 'Camera',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1200',
    features: [
      'High-resolution full-frame mirrorless gear',
      'Real-time tethered screen display',
      'Instant cloud upload to private gallery',
      '3 Master Retouched selects included'
    ],
    popularTag: 'Most Requested',
    model3DType: 'camera',
    modelSubtitle: '85mm f/1.2 Mirrorless Rig'
  },
  {
    id: 'event-photography',
    title: 'Event Photography & Live Gallery',
    category: 'Events',
    shortDesc: 'Live instant QR galleries that deliver guest photos to their phones within 30 seconds.',
    fullDesc: 'Transform event coverage with our instant live gallery. Guests scan a QR code at the entrance, take a selfie, and automatically receive every photo they appear in throughout the night.',
    priceStarting: 45000,
    deliveryTime: 'Real-time (Live)',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Instant selfie guest search',
      'Instant QR Code access for attendees',
      'Custom branded watermark overlay',
      'Live slideshow screen output'
    ],
    popularTag: 'Most Popular',
    model3DType: 'events-stage',
    modelSubtitle: 'Interactive Stage & Arena'
  },
  {
    id: 'instant-reels',
    title: 'Instant Reels & Video Creation',
    category: 'Video',
    shortDesc: 'Cinematic 4K 60fps vertical reels edited on-location and delivered during your event.',
    fullDesc: 'Our dedicated Reel Creators shoot high-fps vertical footage, apply custom color LUTs, sync to trending audio, and deliver ready-to-post Instagram & TikTok reels while the event is still ongoing.',
    priceStarting: 35000,
    deliveryTime: '60 Minutes',
    iconName: 'Video',
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=1200',
    features: [
      '4K 60fps Vertical Cinematic Video',
      'On-site video editor & colorist',
      'Licensed trending audio synchronization',
      'Delivered straight to WhatsApp / AirDrop'
    ],
    popularTag: 'Viral Feature',
    model3DType: 'reels',
    modelSubtitle: '3D Film Reel & Smartphone Gimbal'
  },
  {
    id: 'corporate-shoots',
    title: 'Corporate & Executive Branding',
    category: 'Corporate',
    shortDesc: 'Sleek executive headshots, leadership team portraits, and annual summit coverage.',
    fullDesc: 'Polished photography for Fortune 500 companies, high-growth startups, and executives. Includes mobile lighting setup at your corporate office with instant headshot selection.',
    priceStarting: 55000,
    deliveryTime: '24 Hours',
    iconName: 'Briefcase',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Mobile studio setup with softbox lighting',
      'Instant headshot selection screen for executives',
      'Transparent PNG cutouts for press & web',
      'Corporate license & commercial release'
    ],
    model3DType: 'corporate-light',
    modelSubtitle: 'Studio Key Softbox Light Rig'
  },
  {
    id: 'weddings',
    title: 'Royal Weddings & Pre-Weddings',
    category: 'Wedding',
    shortDesc: 'Ultra-luxury wedding storytelling with live guest galleries, drone coverage, and same-day highlights.',
    fullDesc: 'Capture every ritual and emotion with unmatched artistry. From grand Baraat drone sweeps to candid varmala moments, delivered live to guests and family members worldwide.',
    priceStarting: 120000,
    deliveryTime: 'Same Day Highlights',
    iconName: 'Heart',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Multi-cam crew + FPV Drone pilot',
      'Live Guest QR Gallery for 1000+ guests',
      'Same-day wedding teaser video reel',
      'Printed linen hardcover album with gold foil'
    ],
    popularTag: 'Flagship',
    model3DType: 'wedding-ring',
    modelSubtitle: 'Dual Luxury Rings & Aperture'
  },
  {
    id: 'drone-photography',
    title: 'Drone & Aerial Cinematography',
    category: 'Aerial',
    shortDesc: 'Licensed 4K drone videography and panoramic aerial photos for grand venues & real estate.',
    fullDesc: 'Elevate your event or brand with high-altitude 4K aerial photography. Perfect for venue reveals, destination weddings, corporate campus tours, and outdoor galas.',
    priceStarting: 30000,
    deliveryTime: '6 Hours',
    iconName: 'Compass',
    imageUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Licensed DGCA certified drone pilot',
      '4K 60fps HDR video & RAW 48MP aerial photos',
      'Smooth gimbal stabilized flight paths',
      '360-degree interactive panorama generation'
    ],
    model3DType: 'drone',
    modelSubtitle: '4K Quadcopter Aerial Drone'
  },
  {
    id: 'instant-printing',
    title: 'Instant Photo Printing Bar',
    category: 'On-Site Experience',
    shortDesc: 'High-speed dye-sublimation photo printing setup with custom event frames.',
    fullDesc: 'Delight guests with physical print takeaways! Our high-speed dye-sub printers produce archival lab-quality 4x6" and 6x8" glossy prints in under 8 seconds per photo.',
    priceStarting: 25000,
    deliveryTime: '8 Seconds / Print',
    iconName: 'Printer',
    imageUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Lab-quality waterproof dye-sub prints',
      'Custom graphic frame with event logo & date',
      'Magnetic backings & photo sleeve inclusions',
      'Unlimited print packages available'
    ],
    model3DType: 'printer',
    modelSubtitle: 'Instant Dye-Sub Photo Printer'
  },
  {
    id: 'ai-enhancement',
    title: 'Pro Photo Retouch & Enhancement',
    category: 'Pro Editing',
    shortDesc: 'Skin retouching, sky enhancement, color harmonization, and 8K super-resolution.',
    fullDesc: 'Our high-speed editing team & processing engine automatically analyzes lighting, skin tones, and noise to deliver flawless high-end retouched imagery.',
    priceStarting: 10000,
    deliveryTime: 'Instant / Automated',
    iconName: 'Wand2',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
    features: [
      'Natural skin retouching & blemish removal',
      'Dynamic lighting & sky enhancement',
      'Background clutter removal',
      '8K High-resolution output'
    ],
    popularTag: 'Pro Suite',
    model3DType: 'ai-lens',
    modelSubtitle: 'Precision Lens & Color Processing Core'
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'p-1',
    title: 'The Udaipur Palace Royal Wedding',
    category: 'Wedding',
    location: 'Taj Lake Palace, Udaipur',
    client: 'Aarav & Neha',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200',
    camera: 'Sony A1',
    lens: 'FE 85mm f/1.2 GM',
    iso: '100',
    shutter: '1/2000s',
    deliveredTime: 'Instant Live Gallery',
    photoCount: 650,
    featured: true,
    aiTags: ['Royal Palace', 'Golden Hour', 'Bokeh', 'Traditional Attire', 'Luxury Wedding'],
    lightingStyle: 'Warm Golden Sunlight + Diffused Softbox',
    mood: 'Majestic & Emotional',
    resolution: '45.7 Megapixel RAW',
    recommendedFor: ['Wedding', 'Royal', 'Luxury', 'Portrait', 'Palace']
  },
  {
    id: 'p-2',
    title: 'Global Tech Leadership Summit 2026',
    category: 'Corporate',
    location: 'JW Marriott, Bengaluru',
    client: 'TechCorp International',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
    camera: 'Canon EOS R3',
    lens: 'RF 70-200mm f/2.8L',
    iso: '800',
    shutter: '1/500s',
    deliveredTime: '45 Mins',
    photoCount: 420,
    featured: true,
    aiTags: ['Executive Headshot', 'Keynote Stage', 'Stage Lighting', 'Corporate Branding'],
    lightingStyle: 'High-Contrast Stage Spotlights',
    mood: 'Authoritative & Crisp',
    resolution: '24.1 Megapixel HDR',
    recommendedFor: ['Corporate', 'Summit', 'Business', 'Keynote', 'Executive']
  },
  {
    id: 'p-3',
    title: 'Midnight Vogue High-Fashion Runway',
    category: 'Fashion',
    location: 'Studio 4, South Mumbai',
    client: 'Maison De Couture',
    imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=1200',
    camera: 'Hasselblad X2D 100C',
    lens: 'XCD 55mm f/2.5',
    iso: '64',
    shutter: '1/250s',
    deliveredTime: '15 Mins',
    photoCount: 120,
    featured: true,
    aiTags: ['Haute Couture', 'High Contrast', 'Neon Accents', 'Editorial', '100MP Medium Format'],
    lightingStyle: 'Focused Strobe Grid + Rim Light',
    mood: 'Dramatic & Avant-Garde',
    resolution: '100 Megapixel Medium Format',
    recommendedFor: ['Fashion', 'Editorial', 'Studio', 'Portrait', 'Model']
  },
  {
    id: 'p-4',
    title: 'Sunset Coastal Cliff Aerial Panorama',
    category: 'Drone',
    location: 'Goa Coastal Cliffs',
    client: 'Aura Luxury Resort',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200',
    camera: 'DJI Mavic 3 Pro Cine',
    lens: '24mm Hasselblad Sensor',
    iso: '100',
    shutter: '1/1000s',
    deliveredTime: '2 Hours',
    photoCount: 85,
    featured: false,
    aiTags: ['4K Drone', 'Coastal Horizon', 'Real Estate', 'Landscape', 'HDR Sunset'],
    lightingStyle: 'Natural Ocean Sunset Glow',
    mood: 'Serene & Expansive',
    resolution: '48 Megapixel Aerial RAW',
    recommendedFor: ['Drone', 'Aerial', 'Resort', 'Landscape', 'Ocean']
  },
  {
    id: 'p-5',
    title: 'Silver Gala 25th Birthday Celebration',
    category: 'Birthday',
    location: 'Soho House, Mumbai',
    client: 'Ananya Singhania',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200',
    camera: 'Sony A7R V',
    lens: 'FE 35mm f/1.4 GM',
    iso: '1600',
    shutter: '1/250s',
    deliveredTime: 'Live QR Delivery',
    photoCount: 310,
    featured: true,
    aiTags: ['Candid Celebration', 'Sparklers', 'Nightlife', 'Instant QR Gallery', 'Party Vibes'],
    lightingStyle: 'Ambient Party Warm Glow + On-Camera LED Fill',
    mood: 'Energetic & Festive',
    resolution: '61 Megapixel High-ISO',
    recommendedFor: ['Birthday', 'Events', 'Party', 'Celebration', 'Nightlife']
  },
  {
    id: 'p-6',
    title: 'Automobili Horizon Hypercar Unveiling',
    category: 'Events',
    location: 'Aerocity Convention, New Delhi',
    client: 'Horizon Auto Group',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200',
    camera: 'Sony A1',
    lens: 'FE 24-70mm f/2.8 GM II',
    iso: '400',
    shutter: '1/1000s',
    deliveredTime: '30 Mins',
    photoCount: 520,
    featured: false,
    aiTags: ['Automotive', 'Laser FX', 'Live Stream Sync', 'Hypercar', 'Commercial Launch'],
    lightingStyle: 'Overhead Laser Grid + Spot Beams',
    mood: 'Futuristic & Sleek',
    resolution: '50 Megapixel Speed Capture',
    recommendedFor: ['Events', 'Automotive', 'Launch', 'Commercial', 'Corporate']
  },
  {
    id: 'p-7',
    title: 'Jaipur Fort Twilight Baraat Procession',
    category: 'Wedding',
    location: 'Amer Fort, Jaipur',
    client: 'Rohan & Anusha',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200',
    camera: 'Nikon Z9',
    lens: 'NIKKOR Z 50mm f/1.2 S',
    iso: '320',
    shutter: '1/1250s',
    deliveredTime: 'Same Day Highlights',
    photoCount: 890,
    featured: true,
    aiTags: ['Royal Baraat', 'Heritage Fort', 'Cinematic Portrait', 'Fireworks', 'Live Reels'],
    lightingStyle: 'Torches + Ambient Fireworks Glow',
    mood: 'Grand & Dramatic',
    resolution: '45.7 Megapixel Cinema RAW',
    recommendedFor: ['Wedding', 'Heritage', 'Royal', 'Events', 'Fort']
  },
  {
    id: 'p-8',
    title: 'Apex Motorsport FPV Aerial Track Sweep',
    category: 'Drone',
    location: 'Buddh International Circuit, Greater Noida',
    client: 'Apex Racing Team',
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=1200',
    camera: 'Custom FPV Cinematic Drone + GoPro Hero 12',
    lens: 'Ultra-Wide Cinema Lens',
    iso: '100',
    shutter: '1/4000s',
    deliveredTime: '1 Hour',
    photoCount: 140,
    featured: false,
    aiTags: ['FPV Drone', 'High Speed Motion', 'Racing', '4K 120fps', 'Adrenaline'],
    lightingStyle: 'Direct Daylight High Speed Shutter',
    mood: 'High Octane & Dynamic',
    resolution: '4K High Frame Rate',
    recommendedFor: ['Drone', 'Action', 'Sports', 'Motorsport', 'High Motion']
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    name: 'Kabir & Radhika Oberoi',
    role: 'Bride & Groom',
    companyOrEvent: 'Destination Wedding at Umaid Bhawan',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    comment: 'FLASHCUT was the highlight of our wedding! Every guest received their personal high-res photos via face scan QR codes while the Sangeet dance was still happening. Incredible technology and jaw-dropping picture quality.',
    verifiedEvent: 'Verified Wedding Client'
  },
  {
    id: 't-2',
    name: 'Siddharth Varma',
    role: 'VP of Corporate Events',
    companyOrEvent: 'Sequoia India Tech Summit',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    comment: 'We used to wait 2 weeks for conference photos. With FlashCut, our PR team was posting 4K photos and edited reels during the keynote speech. The speed and polish are unlike anything in the industry.',
    verifiedEvent: 'Verified Corporate Client'
  },
  {
    id: 't-3',
    name: 'Priya Malhotra',
    role: 'Founder & Creative Director',
    companyOrEvent: 'Malhotra Fashion Week',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300',
    rating: 5,
    comment: 'The instant AI color grading and headshot turnaround gave our models and VIP buyers immediate access to runway visuals. FlashCut is truly built for the modern luxury standard.',
    verifiedEvent: 'Verified Fashion Client'
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'personal-delivery-reel',
    name: 'Personal Delivery Reel',
    tagline: 'Budget friendly quick trend reel for bike, car, delivery or personal entry.',
    badgeTag: 'BUDGET FRIENDLY | QUICK TREND REEL',
    category: 'Personal & Quick Entry',
    iconName: 'Bike',
    price: 950,
    billingPeriod: 'per shoot',
    isPopular: false,
    features: [
      'Bike / Car Delivery / Personal Entry',
      '30–40 Minutes Shoot',
      '4K Cinematic Video',
      '1 Instagram Reel (30–45 sec)',
      'Slow Motion + Trend Music',
      'Basic Color Grading',
      'Delivery Within 1 Hour'
    ],
    ctaText: 'Book Personal Delivery Reel'
  },
  {
    id: 'premium-delivery-cinematic',
    name: 'Premium Delivery Cinematic',
    tagline: 'Premium look with more cinematic feel, dramatic entry shots and cover design.',
    badgeTag: 'PREMIUM LOOK | MORE CINEMATIC FEEL',
    category: 'Personal & Quick Entry',
    iconName: 'Car',
    price: 1999,
    billingPeriod: 'per shoot',
    isPopular: true,
    features: [
      'Bike / Car / Birthday Entry / Surprise Moments',
      '1 Hour Coverage',
      '4K Cinematic Shoot',
      '2 Instagram Reels (Different Angles)',
      'Professional Color Grading',
      'Slow Motion + Dramatic Entry Shots',
      'Delivery Within 1 Hour',
      'Thumbnail Cover Design'
    ],
    ctaText: 'Book Premium Delivery Cinematic'
  },
  {
    id: 'quick-reel-package',
    name: 'Quick Reel Package',
    tagline: 'Best choice for birthdays and small intimate moments with same day delivery.',
    badgeTag: 'BIRTHDAY / SMALL MOMENTS BEST',
    category: 'Birthday & Events',
    iconName: 'PartyPopper',
    price: 2000,
    billingPeriod: 'per shoot',
    isPopular: false,
    features: [
      '30 Minutes Shoot',
      '1 Cinematic Instagram Reel (30–45 sec)',
      'Basic Color Edit',
      'Same Day Delivery'
    ],
    ctaText: 'Book Quick Reel Package'
  },
  {
    id: 'haldi-mini-reel',
    name: 'Haldi Mini Reel',
    tagline: 'Focused mini coverage for Haldi ceremonies and small functions.',
    badgeTag: 'HALDI MINI COVERAGE',
    category: 'Haldi & Wedding',
    iconName: 'Sun',
    price: 2000,
    billingPeriod: 'per event',
    isPopular: false,
    features: [
      '1 Hour Coverage',
      '1 Reel (45–60 sec)',
      '20 Edited Photos',
      'Trend Music Sync'
    ],
    ctaText: 'Book Haldi Mini Reel'
  },
  {
    id: 'wedding-entry-reel',
    name: 'Wedding Entry Reel',
    tagline: 'High impact coverage for Bride or Groom entry with slow motion effects.',
    badgeTag: 'BRIDE / GROOM ENTRY REEL',
    category: 'Haldi & Wedding',
    iconName: 'Sparkles',
    price: 3500,
    billingPeriod: 'per entry',
    isPopular: false,
    features: [
      '1.5 Hours Coverage',
      'Bride/Groom Entry Reel',
      '30 Edited Photos',
      'Slow Motion + Cinematic Edit'
    ],
    ctaText: 'Book Wedding Entry Reel'
  },
  {
    id: 'haldi-engagement-special',
    name: 'Haldi / Engagement Special',
    tagline: 'Complete 2 hours coverage with 2 reels, photos and transition effects.',
    badgeTag: '2 HOURS COVERAGE',
    category: 'Haldi & Wedding',
    iconName: 'Heart',
    price: 5000,
    billingPeriod: 'per event',
    isPopular: true,
    features: [
      '2 Hours Coverage',
      '2 Instagram Reels',
      '50 Edited Photos',
      'Trend Transition Effects'
    ],
    ctaText: 'Book Haldi / Engagement Special'
  },
  {
    id: 'wedding-reel-combo',
    name: 'Wedding Reel Combo',
    tagline: 'The flagship wedding package with 3 reels, 80 edited photos, and highlight edit.',
    badgeTag: 'PREMIUM WEDDING COMBO',
    category: 'Haldi & Wedding',
    iconName: 'Crown',
    price: 7000,
    billingPeriod: 'per event',
    isPopular: true,
    features: [
      '3 Hours Coverage',
      '3 Cinematic Reels',
      '80 Edited Photos',
      'Couple Highlight Reel',
      'Delivery Within 3 Days'
    ],
    ctaText: 'Book Wedding Reel Combo'
  }
];

export const ADDONS_DATA: AddOnItem[] = [
  {
    id: 'addon-extra-reel',
    title: 'Extra Reel',
    price: 800,
    iconName: 'Zap',
    description: 'Add an additional 30–45 sec cinematic Instagram Reel to your shoot.'
  },
  {
    id: 'addon-extra-30min',
    title: 'Extra 30 Minutes',
    price: 700,
    iconName: 'Clock',
    description: 'Extend your shoot coverage duration by an additional 30 minutes.'
  },
  {
    id: 'addon-urgent-delivery',
    title: 'Urgent Delivery (Same Day)',
    price: 1000,
    iconName: 'Rocket',
    description: 'Prioritized rapid editing with guaranteed same-day delivery.'
  }
];

export const PHOTOGRAPHERS: Photographer[] = [
  {
    id: 'ph-1',
    name: 'Vikramaditya Rathore',
    specialty: 'Royal Weddings & Portraiture',
    rating: 4.98,
    experienceYears: 12,
    shootsCompleted: 450,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300',
    portfolioSamples: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600'
    ],
    availableLocations: ['Udaipur', 'Mumbai', 'Delhi', 'Jaipur', 'Dubai'],
    gear: 'Sony A1, 85mm f/1.2 GM, Profoto B10X'
  },
  {
    id: 'ph-2',
    name: 'Natasha Kapoor',
    specialty: 'Fashion, Commercial & Instant Reels',
    rating: 4.95,
    experienceYears: 8,
    shootsCompleted: 320,
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300',
    portfolioSamples: [
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600'
    ],
    availableLocations: ['Mumbai', 'Bengaluru', 'Goa', 'London'],
    gear: 'Hasselblad X2D 100C, RED V-Raptor 8K'
  },
  {
    id: 'ph-3',
    name: 'Rohan Deshmukh',
    specialty: 'Corporate Summits & FPV Drone',
    rating: 4.96,
    experienceYears: 10,
    shootsCompleted: 510,
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300',
    portfolioSamples: [
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600'
    ],
    availableLocations: ['Bengaluru', 'Hyderabad', 'Delhi NCR', 'Singapore'],
    gear: 'Canon EOS R3, DJI Mavic 3 Pro Cine, FPV Custom'
  }
];

export const TRUSTED_LOGOS = [
  'TAJ HOTELS', 'SEQUOIA CAPITAL', 'VOGUE INDIA', 'JW MARRIOTT',
  'BMW MOTORRAD', 'RITZ-CARLTON', 'LVMH', 'MICROSOFT', 'CRED'
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Delivery',
    question: 'How does Instant Delivery actually work?',
    answer: 'During the shoot or event, our photographers connect their full-frame cameras via high-speed Wi-Fi 6 or wireless tethering directly to our FlashCut Edge Processing station. Within 15 to 30 seconds of snapping a photo, the image is color graded, enhanced, and synced to your private web gallery or guest QR portal.'
  },
  {
    id: 'faq-2',
    category: 'Smart Gallery & Speed',
    question: 'How do guests find their photos in a crowd of 1000+ people?',
    answer: 'Guests simply scan the FlashCut event QR code with their phone camera, upload or take a quick photo, and our smart gallery search algorithm instantly filters the entire gallery to show only photos they appear in.'
  },
  {
    id: 'faq-3',
    category: 'General',
    question: 'Are Instant Reels really delivered during the event?',
    answer: 'Yes! We assign dedicated Reel Creators equipped with gimbal-stabilized 4K cinema cameras and mobile editing suites. They edit 30-60 second vertical reels synced to trending music and deliver them to your phone while the event is ongoing.'
  },
  {
    id: 'faq-4',
    category: 'Booking & Payment',
    question: 'What is your booking process and cancellation policy?',
    answer: 'You can select your photographer, date, time slot, and package on our platform. We accept credit cards, UPI, Apple Pay, and corporate invoicing. Bookings can be rescheduled up to 48 hours prior with zero penalty.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b-1',
    title: 'How Live QR Photo Matching is Revolutionizing Wedding Photography',
    excerpt: 'Say goodbye to waiting 3 months for wedding photos. Discover how live QR guest match galleries let guests download high-res memories before the reception ends.',
    category: 'Technology & Weddings',
    author: 'Vikramaditya Rathore',
    date: 'July 18, 2026',
    readTime: '4 min read',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    content: 'Traditional event photography suffered from a fundamental bottleneck: post-processing delay. By combining edge color grading with instant QR delivery, FlashCut delivers studio quality in seconds...'
  },
  {
    id: 'b-2',
    title: '10 Secrets to Creating Viral Instagram Reels at Corporate Events',
    excerpt: 'From fast-paced beat syncs to dynamic drone transitions, here is how top brands capture audience attention in 2026.',
    category: 'Corporate Growth',
    author: 'Natasha Kapoor',
    date: 'July 10, 2026',
    readTime: '6 min read',
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800',
    content: 'Corporate events need live hype. Waiting days to post event highlights misses the social media momentum window...'
  }
];
