import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize GoogleGenAI lazily / safely
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Memory database for bookings & invoices
interface Booking {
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
  revisionsRequested?: number;
  photosDelivered?: number;
}

const mockBookings: Booking[] = [
  {
    id: 'FC-8821',
    clientName: 'Aarav Sharma & Neha Mehta',
    clientEmail: 'aarav.mehta@example.com',
    clientPhone: '+91 98765 43210',
    eventType: 'Royal Wedding Photography & Instant Reels',
    date: '2026-08-15',
    timeSlot: '16:00 - 22:00',
    location: 'Taj Lake Palace, Udaipur',
    photographerName: 'Vikramaditya Rathore (Lead)',
    packageTier: 'Ultra Luxury Event',
    totalPrice: 249000,
    status: 'Delivered',
    invoiceId: 'INV-2026-089',
    createdAt: '2026-07-10',
    galleryUrl: 'https://flashcut.studio/g/taj-wedding-aarav-neha',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://flashcut.studio/g/taj-wedding-aarav-neha',
    revisionsRequested: 0,
    photosDelivered: 420,
  },
  {
    id: 'FC-8904',
    clientName: 'TechCorp Annual Summit 2026',
    clientEmail: 'events@techcorp.io',
    clientPhone: '+91 99887 76655',
    eventType: 'Corporate Shoot & Live Gallery',
    date: '2026-08-20',
    timeSlot: '09:00 - 18:00',
    location: 'JW Marriott, Bengaluru',
    photographerName: 'Rohan Deshmukh & Drone Crew',
    packageTier: 'Corporate Brand Suite',
    totalPrice: 185000,
    status: 'Confirmed',
    invoiceId: 'INV-2026-102',
    createdAt: '2026-07-18',
    galleryUrl: 'https://flashcut.studio/g/techcorp-summit-2026',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://flashcut.studio/g/techcorp-summit-2026',
    revisionsRequested: 0,
    photosDelivered: 0,
  },
  {
    id: 'FC-8991',
    clientName: 'Ananya Singhania 25th Birthday Gala',
    clientEmail: 'ananya.s@fashionhouse.com',
    clientPhone: '+91 91234 56789',
    eventType: 'Birthday Event & Instant Printing Bar',
    date: '2026-08-28',
    timeSlot: '19:00 - 23:30',
    location: 'Soho House, Mumbai',
    photographerName: 'Natasha Kapoor',
    packageTier: 'Celebration Master',
    totalPrice: 95000,
    status: 'In Progress',
    invoiceId: 'INV-2026-114',
    createdAt: '2026-07-21',
    galleryUrl: 'https://flashcut.studio/g/ananya-25th-soho',
    qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://flashcut.studio/g/ananya-25th-soho',
    revisionsRequested: 1,
    photosDelivered: 180,
  },
];

// Health API
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', brand: 'FLASHCUT Studio', version: '2.5.0' });
});

// Get Bookings
app.get('/api/bookings', (req, res) => {
  res.json({ success: true, bookings: mockBookings });
});

// Create Booking
app.post('/api/bookings', (req, res) => {
  const b = req.body;
  const newId = `FC-${Math.floor(1000 + Math.random() * 9000)}`;
  const invId = `INV-2026-${Math.floor(100 + Math.random() * 900)}`;
  
  const newBooking: Booking = {
    id: newId,
    clientName: b.clientName || 'Valued Client',
    clientEmail: b.clientEmail || 'client@example.com',
    clientPhone: b.clientPhone || '+91 90000 00000',
    eventType: b.eventType || 'Instant Photography & Reels',
    date: b.date || new Date().toISOString().split('T')[0],
    timeSlot: b.timeSlot || '14:00 - 18:00',
    location: b.location || 'Client Venue',
    photographerName: b.photographerName || 'FlashCut Senior Master Photographer',
    packageTier: b.packageTier || 'Premium Tier',
    totalPrice: b.totalPrice || 75000,
    status: 'Confirmed',
    invoiceId: invId,
    createdAt: new Date().toISOString().split('T')[0],
    galleryUrl: `https://flashcut.studio/g/${newId.toLowerCase()}`,
    qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://flashcut.studio/g/${newId.toLowerCase()}`,
    photosDelivered: 0,
    revisionsRequested: 0,
  };

  mockBookings.unshift(newBooking);
  res.json({ success: true, booking: newBooking });
});

// AI Caption & Reel Script Generator
app.post('/api/ai/caption', async (req, res) => {
  try {
    const { eventType, vibe, clientNotes, keyMoments } = req.body;
    const ai = getGenAI();

    if (!ai) {
      // High-quality fallback response when GEMINI_API_KEY is not configured
      return res.json({
        success: true,
        caption: `✨ Pure magic captured live at ${eventType || 'our luxury shoot'}! Every frame tells a story of elegance, high speed delivery, and timeless emotion. Edited in 60 seconds with FLASHCUT Studio. 📸⚡️\n\n#FlashCutMagic #${(eventType || 'Event').replace(/\s+/g, '')} #InstantReels #LuxuryPhotography #ShotWithFlashCut`,
        reelScript: `0:00 - Slow motion dramatic entrance with warm cinematic color grade\n0:02 - Fast sync transitions on the beat to guest smiles and instant live photo prints\n0:05 - Drone sweep over the venue highlight\n0:08 - Call to action: Scan QR for your instant high-res photo gallery!`,
        recommendedSong: 'Massive Attack - Teardrop (Lofi Edit) or Rufus Du Sol - Innerbloom',
        hashtags: ['#FlashCutStudio', '#InstantPhotoDelivery', '#LuxuryEventCoverage', '#ReelsInMinutes'],
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Generate a luxury social media reel caption, script breakdown, recommended trending audio track, and hashtags for a FlashCut photoshoot/event.
Details:
Event Type: ${eventType || 'Luxury Event Photography'}
Vibe/Aesthetic: ${vibe || 'Cinematic, High-Fashion, High-Speed'}
Key Moments: ${keyMoments || 'Entrance, Live QR photo delivery, Dance floor, Drone shot'}
Special Notes: ${clientNotes || 'N/A'}

Return JSON format with fields:
- caption (string)
- reelScript (string, timestamped sequence)
- recommendedSong (string)
- hashtags (array of strings)`,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({ success: true, ...parsed });
  } catch (error: any) {
    console.error('Gemini Caption Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Event Summary Generator
app.post('/api/ai/event-summary', async (req, res) => {
  try {
    const { eventName, guestCount, photoCount, reelsCount } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        success: true,
        summary: `What an unforgettable celebration at ${eventName || 'The FlashCut Live Event'}! Over ${photoCount || 350} high-definition photos and ${reelsCount || 12} instant 4K Instagram reels were captured, AI-enhanced, and delivered live to ${guestCount || 200} guests via personal QR code galleries within 15 seconds of capture.`,
        guestThankYouNote: `Thank you for being part of this magical experience! Access your personalized face-recognized photo album and high-res downloads anytime at your private FlashCut link.`,
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `Create a luxurious post-event summary report and guest thank-you note for FLASHCUT Instant Photography platform.
Event Name: ${eventName || 'Luxury Gala'}
Guest Count: ${guestCount || '250'}
Photos Captured: ${photoCount || '500'}
Instant Reels Delivered: ${reelsCount || '15'}

Return JSON format with fields:
- summary (string)
- guestThankYouNote (string)`,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({ success: true, ...parsed });
  } catch (error: any) {
    console.error('Gemini Summary Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Natural Language Photo Search
app.post('/api/ai/photo-search', async (req, res) => {
  try {
    const { query } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        success: true,
        matchedTags: ['sunset', 'bride', 'golden hour', 'smile', 'drone perspective', 'black tie'],
        confidence: 0.98,
        description: `Found 14 photos matching "${query}". Identified face profiles and lighting conditions.`,
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: `User is searching in a luxury photo gallery for: "${query}".
Break down the search intent into visual tags, lighting styles, subject tags, and facial attributes.

Return JSON format with fields:
- matchedTags (array of strings)
- confidence (number between 0.85 and 0.99)
- description (string summary of match strategy)`,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    res.json({ success: true, ...parsed });
  } catch (error: any) {
    console.error('Gemini Search Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start Express and integrate Vite in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FLASHCUT Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
