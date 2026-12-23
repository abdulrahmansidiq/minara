export interface Destination {
  id: string;
  name: string;
  country: string;
  region: 'Indonesia' | 'Asia Tenggara';
  category: 'Pulau & Pantai' | 'Budaya & Alam' | 'Kota Modern';
  priceUsd: number;
  priceLabel: string;
  image: string;
  tagline: string;
}

export interface VehicleClass {
  id: 'standard' | 'business' | 'first';
  name: string;
  subtitle: string;
  modelName: string;
  passengers: number;
  luggage: number;
  basePriceUsd: number;
  icon: string;
  image: string;
}

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1759614581731-4c7090648de0?auto=format&fit=crop&w=1400&q=80';

export const AVIATION_SERVICE_IMAGE =
  'https://images.unsplash.com/photo-1768346564233-d71f37bd19b6?auto=format&fit=crop&w=1200&q=80';

export const APP_MOCKUP_IMAGE =
  'https://images.unsplash.com/photo-1619468129361-605ebea04b44?auto=format&fit=crop&w=900&q=80';

export const BOOKING_BG_IMAGE =
  'https://images.unsplash.com/photo-1745271051251-6b368ac060c5?auto=format&fit=crop&w=1400&q=80';

export const PAYMENT_BG_IMAGE =
  'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=1600&q=80';

export const EXECUTIVE_JET_THUMB =
  'https://images.unsplash.com/photo-1768162489838-a60652f3dfe4?auto=format&fit=crop&w=800&q=80';

export const VEHICLE_CLASSES: VehicleClass[] = [
  {
    id: 'standard',
    name: 'Light Jet',
    subtitle: 'Efisien untuk rute regional',
    modelName: 'Minara Citation CJ3+',
    passengers: 4,
    luggage: 4,
    basePriceUsd: 890,
    icon: 'flight',
    image: EXECUTIVE_JET_THUMB,
  },
  {
    id: 'business',
    name: 'Midsize Jet',
    subtitle: 'Ideal untuk perjalanan bisnis',
    modelName: 'Minara Challenger 350',
    passengers: 8,
    luggage: 8,
    basePriceUsd: 1450,
    icon: 'airplanemode_active',
    image: EXECUTIVE_JET_THUMB,
  },
  {
    id: 'first',
    name: 'Heavy Jet',
    subtitle: 'Jangkauan global & kabin mewah',
    modelName: 'Minara Gulfstream G650',
    passengers: 14,
    luggage: 16,
    basePriceUsd: 2400,
    icon: 'diamond',
    image: EXECUTIVE_JET_THUMB,
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'bali-ubud',
    name: 'Bali (Ubud)',
    country: 'Indonesia',
    region: 'Indonesia',
    category: 'Budaya & Alam',
    priceUsd: 890,
    priceLabel: 'Mulai Rp 13.800.000',
    image:
      'https://images.unsplash.com/photo-1748935535672-091f0057e0d8?auto=format&fit=crop&w=900&q=80',
    tagline: 'Penerbangan langsung ke Bandara Ngurah Rai (DPS) menuju pesona pura & alam Ubud',
  },
  {
    id: 'nusa-penida',
    name: 'Nusa Penida',
    country: 'Indonesia',
    region: 'Indonesia',
    category: 'Pulau & Pantai',
    priceUsd: 950,
    priceLabel: 'Mulai Rp 14.700.000',
    image:
      'https://images.unsplash.com/photo-1577717903315-1691ae25ab3f?auto=format&fit=crop&w=900&q=80',
    tagline: 'Tebing karang ikonik Pantai Kelingking dan perairan biru jernih Bali Selatan',
  },
  {
    id: 'bromo',
    name: 'Gunung Bromo',
    country: 'Indonesia',
    region: 'Indonesia',
    category: 'Budaya & Alam',
    priceUsd: 780,
    priceLabel: 'Mulai Rp 12.100.000',
    image:
      'https://images.unsplash.com/photo-1602154663343-89fe0bf541ab?auto=format&fit=crop&w=900&q=80',
    tagline: 'Terbang ke Bandara Juanda (SUB) atau Malang untuk menyaksikan matahari terbit Bromo',
  },
  {
    id: 'lombok',
    name: 'Lombok & Sembalun',
    country: 'Indonesia',
    region: 'Indonesia',
    category: 'Pulau & Pantai',
    priceUsd: 840,
    priceLabel: 'Mulai Rp 13.000.000',
    image:
      'https://images.unsplash.com/photo-1704105677738-2bb9d2d8e8c1?auto=format&fit=crop&w=900&q=80',
    tagline: 'Akses langsung ke Bandara Internasional Lombok (LOP) menuju Mandalika & Rinjani',
  },
  {
    id: 'diamond-beach',
    name: 'Diamond Beach',
    country: 'Indonesia',
    region: 'Indonesia',
    category: 'Pulau & Pantai',
    priceUsd: 980,
    priceLabel: 'Mulai Rp 15.200.000',
    image:
      'https://images.unsplash.com/photo-1573790387438-4da905039392?auto=format&fit=crop&w=900&q=80',
    tagline: 'Surga pesisir tersembunyi dengan pasir putih dan formasi tebing megah',
  },
  {
    id: 'tegallalang',
    name: 'Gianyar, Bali',
    country: 'Indonesia',
    region: 'Indonesia',
    category: 'Budaya & Alam',
    priceUsd: 870,
    priceLabel: 'Mulai Rp 13.500.000',
    image:
      'https://images.unsplash.com/photo-1678078476300-aa5291ea8c41?auto=format&fit=crop&w=900&q=80',
    tagline: 'Terasering sawah hijau dan ketenangan budaya Bali yang autentik',
  },
  {
    id: 'singapore',
    name: 'Singapura',
    country: 'Singapura',
    region: 'Asia Tenggara',
    category: 'Kota Modern',
    priceUsd: 1150,
    priceLabel: 'Mulai Rp 17.800.000',
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
    tagline: 'Penerbangan eksekutif menuju Bandara Changi VIP & Marina Bay',
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    region: 'Asia Tenggara',
    category: 'Kota Modern',
    priceUsd: 1250,
    priceLabel: 'Mulai Rp 19.300.000',
    image:
      'https://images.unsplash.com/photo-1523731407965-2430cd12f5e4?auto=format&fit=crop&w=900&q=80',
    tagline: 'Rute internasional menuju Suvarnabhumi (BKK) dan pusat metropolitan Thailand',
  },
  {
    id: 'kuala-lumpur',
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    region: 'Asia Tenggara',
    category: 'Kota Modern',
    priceUsd: 1090,
    priceLabel: 'Mulai Rp 16.900.000',
    image:
      'https://images.unsplash.com/photo-1699977660338-3159406901f9?auto=format&fit=crop&w=900&q=80',
    tagline: 'Terbang privat ke KLIA / Subang SkyPark menuju kawasan menara Petronas',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sari Wijaya',
    role: 'Direktur Korporat',
    quote:
      'Pengalaman terbang paling mulus yang pernah saya rasakan. Proses boarding VIP sangat cepat, kabin jet tenang, dan kru sangat ramah.',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Budi Santoso',
    role: 'Pelancong Bisnis',
    quote:
      'Minara selalu menjadi pilihan utama untuk penerbangan keluarga dan bisnis kami. Jadwal terbang sangat tepat waktu dan kabinnya sangat nyaman.',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    name: 'Elena Kusuma',
    role: 'Lifestyle Concierge',
    quote:
      'Sebagai concierge, saya hanya merekomendasikan layanan penerbangan terbaik untuk klien. Minara konsisten menghadirkan standar armada pesawat dan pelayanan prima.',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  },
];

export const FAQS = [
  {
    q: 'Seberapa jauh sebelum jadwal terbang saya harus memesan?',
    a: 'Kami menyarankan pemesanan minimal 24 jam sebelum keberangkatan untuk menjamin kesiapan pesawat dan slot bandara, meski kami tetap melayani charter mendadak dalam 4–6 jam.',
  },
  {
    q: 'Bagaimana kebijakan pembatalan penerbangan di Minara?',
    a: 'Pembatalan yang dilakukan lebih dari 24 jam sebelum jadwal lepas landas sepenuhnya gratis. Pembatalan di bawah 24 jam dapat dikenakan biaya penjadwalan ulang.',
  },
  {
    q: 'Apakah tarif yang tertera berlaku per kursi atau per pesawat?',
    a: 'Tarif charter Minara berlaku per pesawat sesuai kelas jet yang dipilih, sudah termasuk biaya navigasi, kru kabin, serta kapasitas bagasi kabin.',
  },
];
