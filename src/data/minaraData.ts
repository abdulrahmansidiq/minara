export interface Destination {
  id: string;
  name: string;
  country: string;
  category: 'Internasional' | 'Domestik' | 'Pesisir' | 'Perkotaan';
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
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAe-8LTStvpMd8R1aW1pk1B6KviywA6kwaxvRH8KTQXZ_dL1gJYQ-vL9cbmjIplRhA6WVUfiLzJU93wTYheIMbeUPzluNlwKw2K1Z8tcandP6d1Bo1PKKPqRY5wzhBAkcYmi3bXVq4Wr-SpJwKtkjQf5HQFlELchH7FYUgs3XjzwDH4s8prD1OpOAQwhCF1odev2lC-vkSI6NV5JrDZWWDJ6gy0WiEnQ9_vbaponMctAVXcz5kgWo3HohE5gjgs4KWvR9RpPmlFb0H-';

export const CHAUFFEUR_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCL-bE5wBepbXLVpj0XLVTlxCyiMUT79N1RkZCS9s0T0S6rigXzIhLjLzm0BkWOZc0fuIrGZ1x5ewXuhF8Qb1OA6Eqj94Rjxj7qqCIEpdTPOTIpEEFNT_p-Vh5bypjcbSdi-Z9mykrhR2tnB7SPZWmp3PnVGdeGy_z74rX0Vmxs9QPxQzs8MAc7XjNYTedO8py2tR55uYtAScSnFjzkPoxr_-t73HRysSAEKLei3wS_BXZbSOGCp6xg5AADnxbGdHPblI9Qdowl8izh';

export const APP_MOCKUP_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAJ5IqebwrmIHT3jWBTJt0jfCQyQVrjLTJwVSlkrXcWlOIKG9jFJAi5Kis_QTHR6SSgyG1omGTQtbyyB3IkTXd_o1I6ghyFMn3tAOunfW77DIy_ZZU7YJ4THeFKa6O79SmcG__sf6iS-nExAgc5EFgPoVLWHcv4573ermdUaYqLvp3kqF-7WXgdzvMoUQcie2RdSGXE6j7gz5M04EPSU8hVR4jUdi5OdoiQ25wmoCOws_-bVWbaNlhJtt9Vti0YaKtzKD1wad8CnSpM';

export const BOOKING_BG_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAB9JJcD2WFzB0JG40zT6lfjv28uVBekYlDqKM4iecKr59vjmgIsAdP3sZiilEYsWh7ZgZKZApKwX2BD2CncUOIOnyoFbvWCpwF7i8WUUkspNpgk7UDIVb0azWmSG4jOZb3Cm4Wf5QpIaKIjXdSIsSJOXpZyq7wn7pkIcKbs7NMT28J7dKrzmwoAiefFwg4owbJYICfOKpKQoDITYhB_xNJLL6kaZ470-bWXxIZKRf_O2dErybY6KTh3suKSB5CVaP6F0Dr2UtX4Aqc';

export const PAYMENT_BG_IMAGE =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDNyjB4lN1oZ5vLRFO2Lcq9cQcPGF4rOWAxTtWF4_MI6u2dBdpJAoDMsY_h-3RGKWO_QWezLva-FPRZpzphURmyuxsYQTnEvjEa5TkebY56QsacnVUXL0Lcb50tHY1YvMO_-_VioNYIRdSxHcPB1FpMN3SdUhsZEqMa73ZuuH0jJWJTjWotwtwO7qXHA-Kux5Lt7W5oxmIKEBc_lEEc2-1odelC5uHy5yd9SxytkeKOPv8exjcfa7jpc3dqLQ9BTBYfBZbcdkwVrqfM';

export const EXECUTIVE_SEDAN_THUMB =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBXxdx5Qm0kOmSOpiuKE_gTz3WBg60HWiCK0PCGpFGQe0TkHbIqvKcHIOSvH97NsA2PbzxGG0lYiQDfOrvBtNTMhnO2D8mRgne_lSNQT-IXMIhrnWzfK3IDmHOiUaeCWyLfMaKHk-y7EGxCcs-21q5Do4g_hNg0LXLi6QWBbTMEIpxjt_wzZbE6F0CgjisfvrL6n4F56ngnQd37e1HW0DeZ4lzI9A4hKfb3Z-UxZLk2J22JQdbtkJ-fPdvOohWuBH7CtzA1P_89QBS0';

export const VEHICLE_CLASSES: VehicleClass[] = [
  {
    id: 'standard',
    name: 'Standard',
    subtitle: 'Efisiensi & kenyamanan harian',
    modelName: 'Minara Comfort Sedan',
    passengers: 3,
    luggage: 2,
    basePriceUsd: 89,
    icon: 'directions_car',
    image: EXECUTIVE_SEDAN_THUMB,
  },
  {
    id: 'business',
    name: 'Business',
    subtitle: 'Ideal untuk perjalanan eksekutif',
    modelName: 'Minara S-Class Executive',
    passengers: 3,
    luggage: 3,
    basePriceUsd: 145,
    icon: 'business_center',
    image: EXECUTIVE_SEDAN_THUMB,
  },
  {
    id: 'first',
    name: 'First Class',
    subtitle: 'Kemewahan dan privasi maksimal',
    modelName: 'Minara Maybach Signature',
    passengers: 4,
    luggage: 4,
    basePriceUsd: 220,
    icon: 'diamond',
    image: EXECUTIVE_SEDAN_THUMB,
  },
];

export const DESTINATIONS: Destination[] = [
  {
    id: 'london',
    name: 'London',
    country: 'Inggris',
    category: 'Internasional',
    priceUsd: 89,
    priceLabel: 'Mulai Rp 1.350.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeg7d0oQ-pxfcqZ-LpqOuGLLwALnFdhZNEpzxnnyocUt5YPQAqd_hvJzNSsN4g4nQAmeRZRRcY3gMCk96ZnUKWNjmocX0_gTQYWgWPa9x0BGHd5BTkWR9irfWrBZLMKQ2GGA3JzNjVeiEoifI_xi-vn6jofY_Qko-ilx1fUFOqqhXiky26j3cYW3ZwI1VJyRqBhora0eEmHKkvx1eDayc9Gv77KVRtvnOWzhc_7fdAB-n5HKj2bLd-a8fqUKDxJP2zGJpBwsM1XyWc',
    tagline: 'Antar-jemput Heathrow & pusat bisnis Mayfair',
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'Prancis',
    category: 'Internasional',
    priceUsd: 95,
    priceLabel: 'Mulai Rp 1.490.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBAWRxzCkb8wZYhODtpXmx8BsBefke9Al04nnfdLw-6yD0Gfj4N7lgkkkkm8ec_B44hjWMYmMmjLBS_n2pw5A2gkQSzK3H6p6vTuM5QtTirS3UgKr_Z6B58vs-Og9fQzOx3McJPWHiOdj5yzJwRR3iJcQfwolYjpg7JLfbS_PX9hNhLRJAZsrdB80zb6obOf_O9zeybZIl0T67Di3pVCXp_XIZZV9a2vALvsBspGwqH0nUjSsZYUWEzGWNOPiEFOTTqtwCba15TSWyo',
    tagline: 'Layanan privat CDG ke Champs-Élysées',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'Uni Emirat Arab',
    category: 'Perkotaan',
    priceUsd: 120,
    priceLabel: 'Mulai Rp 1.850.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAo1_oakxIbCOAY2_cEw-t4X3PYzCn7I6gXQmowITLfvpMd7Ij5JijL6gl4i89H88dpLB6Naj1TLsYfD3saFz-Ngs_X4Ru-B6tRbjxki0kFCgfIVaiSA2QJ3C05vUtMzSQNmDWE9fWylqoSZa7l8VwN0unik7kvChW8q0qNA4x_e234_jhMcNRe4KRKnt-YjD-1qBltbKdsLV2f0RbYxl2mMk55YR50cTIgXFNZ5J-Bnw3KEIx2mGRk04g2tW2o778oB4RdFn3xA66q',
    tagline: 'Transfer VIP dari Bandara DXB ke Downtown Dubai',
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'Amerika Serikat',
    category: 'Perkotaan',
    priceUsd: 110,
    priceLabel: 'Mulai Rp 1.720.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCc1xWAqB-FNXZTb9Lt8WuHUhzmvXVmIG_XhPgfqZz8l0s2Qa1fP8ifapIJhXNh2oAEfwyG3GYGMw68VxgmXhm52y4vM5KalOuolkMN5GYA67Q4Qr8IsDcJWkZ-ERRN6_YdAAMJASIXXbz9e-4-j9d1AsoFMh-H2VcrvnGelfJew2587-UEd33VGdNpmkt6vf8U_8Vj8wLBHpn0bfjMTVO0aN2oUP3W5un3nonAfyXyFfFstv4SRcT5JYaa8_3kekQ_FBxJyoH-9vFN',
    tagline: 'Perjalanan eksekutif JFK ke Manhattan',
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Jepang',
    category: 'Internasional',
    priceUsd: 115,
    priceLabel: 'Mulai Rp 1.790.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBUKCaVrA4S4dsXzDyxSzTwpBP35EhtpTbpSFyZincp1ZsxGySB6XY5wqF2DcEBJ2e52XjSCAmKmGwKvom3V2_DiYq0sEKfc7CUnH0YuWI1jRoO3bW9qIgWc0JiueIBSAV2YshkNDnJsKyoWEV8MkiwILDtcHxFidUC7zvzEQzCdWgiO4sAi_AC696AoICAr9OyxkcDZVK5YzFru16I67aLhJgTFDEqJb2hEhStyVWmqmE8Nb0bULOvnkkYu9hWaIRCFNOlE2V4ZaiB',
    tagline: 'Ketepatan waktu sempurna dari Haneda & Narita',
  },
  {
    id: 'amalfi',
    name: 'Pantai Amalfi',
    country: 'Italia',
    category: 'Pesisir',
    priceUsd: 210,
    priceLabel: 'Mulai Rp 3.250.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD96z5cDVzKvEro1N_iRMyNR3lgNUgYQ3Vp1YJbyV4CDUEIIhJPd7_BcnKQWdTso3Ju8eALgksQzHdGH7kEF2VS6ETnAtc9FVqzkAxZLclhTrbMC-M9ayBDLPAHBNZfiB7qEIxG4zbDqf6oySNuwuh1TFk2Ju78OiGvKZ5PeNNfY-yJnjsvith5W4PzOW8DrTUs2wB50Fx8Vt8-n9bbGoWmMraCjKLifZm2a-M6Bw9OugVu10IXaw_qC-tr20Y2OPmuJmUpEscfxMpm',
    tagline: 'Tur pesisir Positano & Ravello dengan sopir privat',
  },
  {
    id: 'singapore',
    name: 'Singapura',
    country: 'Singapura',
    category: 'Domestik',
    priceUsd: 145,
    priceLabel: 'Mulai Rp 2.250.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJNjhPQT-p0FyRrUgG6GpX5cuOK_ZSqbVKbhd05CNwf_MkUm3mMpVs3_gzz1zJcVtkkoNWWldi7wTg9lbTLUKtBLX6dk1MP6cOdGo5AcAy-ZiPJk8O2rnasLUlzSNmqVgVk99CphEBhb1WZhdFvCdzlLVdSMC1izdCLhriVIl2pEuSRQXUgUzsA3uZHjptDgI5Pt8IPEndyTRtNrF5MHUqTaKAVzD71glysXjwXZvOg2DLdjETfdUA25_FjjbuUGNf3hoD7YM-yTpv',
    tagline: 'Layanan Changi VIP menuju Marina Bay',
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Yunani',
    category: 'Pesisir',
    priceUsd: 190,
    priceLabel: 'Mulai Rp 2.950.000',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIO0Pz2SqAeJmE6SINeKIyyl7pHK08pPM6RKoCEzq2MCRBb5jZv-gVjdZxt6ToPd904E_lC3ERtT4l4vLQQv8WiUJshTLTPSWyyQ3imwwfRAyx2O2oo1m_kfYhxQDHMO_dLRit74R35f_CNxjYqGxRYDonyxPuBiTs7MXi-zib0mY3jkLXq-YVt7G81xtwZR9sYU0RRYVi7zcMwa5alar5n4PL0LcXl7EBhGts9SFB8h6j1x5yDbyvbzj8XVjghHMSHmjPP_LhOwbH',
    tagline: 'Perjalanan mewah melintasi Oia & Fira',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Sari Wijaya',
    role: 'Direktur Korporat',
    quote:
      'Antar-jemput bandara paling mulus yang pernah saya rasakan. Pengemudi sudah menunggu dengan papan nama dan armada sangat bersih.',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCftB3HmEqNdcf2ddTpJcyVYBVq1rhjNT2FTDur5jhyuwFNcQrYB88pV03USo7rcWdQMpBlCIoiHO1W1_-XTaSwNYB3BjqUlyN0P6yXl89pm7n5gCeRYP4AEIocdwtx0XpTbpLO2My30CFAJTQBWqhUDKePhv_iwbEHSiljSWY2sCVHgx9qxrH6IDbhBCDbVA33y-tr0BVuiJzOM9nO9Kt82P_Igynohr859s1BJfU4MDW-mCt9Sm3MaVT2_whhExMEjteRRdFGc2Cm',
  },
  {
    name: 'Budi Santoso',
    role: 'Pelancong Bisnis',
    quote:
      'Minara selalu menjadi pilihan utama untuk perjalanan keluarga kami. Tersedia kursi anak dan kabin luas yang membuat perjalanan bebas stres.',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfNzLzkRx11F3Os-zXZ8_G0jaz5RYZN1kBwr9nqAjJkgUFp4z3wr_BO_mq_sM6ohVSg7g-KnQn3f_dGj2xlXi52tsdQ6uo6yHGOyON5U3uAa20EImsfWUTpKz5nthd8lpIfbsml_Tb1h4WpFySyCh2bUbFt_TJy-xX-3VAF4CyZLAegJyaDSKmIROZfKJ2tRfppj7Oyod0rzHy5ozD0pVnusGEukx7-YH8fedfKObUyakwvhTPxa27-bLd6lnZ2suQL8-pJpHjaNt-',
  },
  {
    name: 'Elena Kusuma',
    role: 'Lifestyle Concierge',
    quote:
      'Sebagai concierge, saya hanya merekomendasikan layanan terbaik untuk klien. Minara konsisten menghadirkan standar armada dan pelayanan prima.',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBxYgqALk-aevKX4oPltoap2rnueTVN3rKh8CR_GXhbjCqf5F7oaPMtHWX6nCPpclqunqTM_WBHBOGdyK7-NVJIZlGMM7UV9cJZUzS6BqsZ-EySXmKIOnoolDUrk7VYyEaZuZFOWnCrI2xgsAyX3y51GhTZNiqcXIl2EaMYvaWAKiIkI-5tI6ZZXsjLZGXGCcgjeBRuad_xgflqo95d-qhit03EetQCb688InWsEy8QTiH6DuE1iUG5zgckKTaFLfkaFkUT7kX9RQnz',
  },
];

export const FAQS = [
  {
    q: 'Seberapa jauh sebelum keberangkatan saya harus memesan?',
    a: 'Kami menyarankan pemesanan minimal 24 jam sebelumnya untuk menjamin ketersediaan armada pilihan Anda, meskipun kami tetap melayani permintaan mendadak dalam 2–4 jam.',
  },
  {
    q: 'Bagaimana kebijakan pembatalan di Minara?',
    a: 'Pembatalan yang dilakukan lebih dari 12 jam sebelum jadwal penjemputan sepenuhnya gratis. Pembatalan di bawah 12 jam dapat dikenakan biaya administrasi ringan.',
  },
  {
    q: 'Apakah harga yang tertera berlaku per orang atau per kendaraan?',
    a: 'Seluruh tarif Minara berlaku per kendaraan, sudah termasuk pajak serta kapasitas bagasi sesuai kelas armada yang Anda pilih.',
  },
];
