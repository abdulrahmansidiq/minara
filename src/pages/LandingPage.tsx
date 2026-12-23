import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import {
  APP_MOCKUP_IMAGE,
  AVIATION_SERVICE_IMAGE,
  DESTINATIONS,
  FAQS,
  HERO_IMAGE,
  TESTIMONIALS,
} from '../data/minaraData';
import { useBooking } from '../context/BookingContext';

const FEATURES = [
  {
    icon: 'airline_seat_recline_extra',
    title: 'Kenyamanan Kabin Premium',
    desc: 'Nikmati kabin jet eksekutif dengan kursi kulit ergonomis, Wi-Fi berkecepatan tinggi, dan hidangan pilihan.',
  },
  {
    icon: 'flight_takeoff',
    title: 'Pilot & Kru Berlisensi',
    desc: 'Awak kokpit dan pramugari kami tersertifikasi internasional serta berdedikasi pada keselamatan penerbangan.',
  },
  {
    icon: 'payments',
    title: 'Harga Transparan',
    desc: 'Tanpa biaya tersembunyi. Tarif charter pesawat ditampilkan jelas sejak awal pemesanan.',
  },
  {
    icon: 'radar',
    title: 'Pelacakan Penerbangan Live',
    desc: 'Pantau status penerbangan, jadwal lepas landas, dan rute udara secara real-time melalui aplikasi.',
  },
  {
    icon: 'touch_app',
    title: 'Pemesanan Instan',
    desc: 'Pesan pesawat pribadi atau kursi eksekutif dalam hitungan detik langsung dari web atau aplikasi Minara.',
  },
  {
    icon: 'verified_user',
    title: 'Aman & Terenkripsi',
    desc: 'Standar keselamatan aviasi tertinggi dipadukan dengan enkripsi transaksi tingkat enterprise.',
  },
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { booking, updateBooking } = useBooking();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/pesan');
  };

  const handleDestinationBook = (cityName: string) => {
    updateBooking({ dropoff: `Pusat Kota ${cityName}` });
    navigate('/pesan');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-10 md:pt-16 lg:pt-20 pb-20 md:pb-28 lg:pb-36 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-container/15 rounded-full blur-3xl pointer-events-none animate-float-slow" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 md:space-y-8 animate-fade-in-up min-w-0">
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface leading-tight">
              Perjalanan Anda <span className="text-primary">Dimulai di Sini</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
              Rasakan pengalaman terbang kelas dunia. Pemesanan pesawat instan, akses terminal VIP, dan armada jet eksekutif yang dirancang untuk kenyamanan perjalanan udara Anda.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/pesan')}
                className="bg-primary-container text-on-primary-container px-8 py-4 rounded-full font-label-md shadow-lg hover:scale-105 transition-transform"
              >
                Pesan Sekarang
              </button>
              <button
                type="button"
                onClick={() => navigate('/destinasi')}
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-label-md hover:bg-primary/5 transition-colors"
              >
                Jelajahi Rute
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative pb-4 lg:pb-0 animate-fade-in-up min-w-0" style={{ animationDelay: '120ms' }}>
            <div className="rounded-24 overflow-hidden shadow-2xl">
              <img
                src={HERO_IMAGE}
                alt="Pesawat jet eksekutif Minara di landasan saat senja"
                className="w-full h-[280px] sm:h-[380px] lg:h-[500px] object-cover"
              />
            </div>

            {/* Glassmorphic Booking Widget */}
            <form
              onSubmit={handleHeroSearch}
              className="mt-6 lg:mt-0 lg:absolute lg:-bottom-10 lg:-left-12 w-full lg:w-[460px] glass-card p-5 sm:p-6 md:p-8 rounded-24 shadow-2xl z-10"
            >
              <div className="grid grid-cols-2 gap-4 mb-5">
                <button
                  type="button"
                  onClick={() => updateBooking({ tripType: 'one-way' })}
                  className={`pb-2 font-label-md transition-colors ${
                    booking.tripType === 'one-way'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant border-b border-outline-variant/40'
                  }`}
                >
                  Sekali Jalan
                </button>
                <button
                  type="button"
                  onClick={() => updateBooking({ tripType: 'round-trip' })}
                  className={`pb-2 font-label-md transition-colors ${
                    booking.tripType === 'round-trip'
                      ? 'text-primary border-b-2 border-primary'
                      : 'text-on-surface-variant border-b border-outline-variant/40'
                  }`}
                >
                  Pulang Pergi
                </button>
              </div>

              <div className="space-y-3.5">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                    location_on
                  </span>
                  <input
                    type="text"
                    value={booking.pickup}
                    onChange={(e) => updateBooking({ pickup: e.target.value })}
                    placeholder="Bandara keberangkatan?"
                    className="w-full h-13 pl-12 pr-4 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                    near_me
                  </span>
                  <input
                    type="text"
                    value={booking.dropoff}
                    onChange={(e) => updateBooking({ dropoff: e.target.value })}
                    placeholder="Bandara tujuan?"
                    className="w-full h-13 pl-12 pr-4 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                      calendar_month
                    </span>
                    <input
                      type="date"
                      value={booking.date}
                      onChange={(e) => updateBooking({ date: e.target.value })}
                      className="w-full h-13 pl-12 pr-3 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary text-sm"
                    />
                  </div>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                      group
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={8}
                      value={booking.passengers}
                      onChange={(e) =>
                        updateBooking({ passengers: Math.max(1, Number(e.target.value) || 1) })
                      }
                      placeholder="Penumpang"
                      className="w-full h-13 pl-12 pr-4 bg-surface-container-lowest border-none rounded-xl focus:ring-2 focus:ring-primary text-sm"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary py-3.5 rounded-xl text-white font-label-md hover:bg-on-primary-fixed-variant transition-colors"
                >
                  Cari Tarif Terbaik
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '100K+', label: 'Pelanggan' },
            { value: '500+', label: 'Rute Global' },
            { value: '98%', label: 'Kepuasan' },
            { value: '24/7', label: 'Dukungan' },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delayMs={idx * 90} className="text-center space-y-2">
              <div className="font-display-lg text-headline-lg text-primary">{stat.value}</div>
              <div className="font-label-md text-on-surface-variant uppercase tracking-widest text-xs md:text-sm">
                {stat.label}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Popular Destinations Preview */}
      <section className="py-20 md:py-section-gap">
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
                Destinasi Populer
              </h2>
              <p className="font-body-md text-on-surface-variant">
                Jangkauan global dengan layanan lokal berstandar tinggi di setiap kota besar.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/destinasi')}
              className="hidden md:flex items-center gap-2 text-primary font-label-md hover:gap-3 transition-all shrink-0"
            >
              Lihat Semua <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {DESTINATIONS.slice(0, 4).map((city, idx) => (
              <Reveal
                key={city.id}
                delayMs={idx * 100}
                className="group relative rounded-24 overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1.5"
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="text-white font-headline-md mb-1">{city.name}</div>
                    <div className="text-primary-fixed font-label-md">{city.priceLabel}</div>
                    <button
                      type="button"
                      onClick={() => handleDestinationBook(city.name)}
                      className="mt-4 w-full bg-white/20 backdrop-blur-md text-white border border-white/30 py-2.5 rounded-full font-label-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"
                    >
                      Pesan Sekarang
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 md:hidden text-center">
            <button
              type="button"
              onClick={() => navigate('/destinasi')}
              className="inline-flex items-center gap-2 text-primary font-label-md"
            >
              Lihat Semua Destinasi <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Minara */}
      <section className="py-20 md:py-section-gap bg-surface">
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
              Mengapa Memilih Minara
            </h2>
            <p className="font-body-md text-on-surface-variant">
              Kami mendefinisikan ulang standar penerbangan eksekutif di setiap mil udara Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((feat, idx) => (
              <Reveal
                key={feat.title}
                delayMs={idx * 80}
                className="bg-surface-container p-8 rounded-24 hover:bg-primary-container group transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-white/20 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined">{feat.icon}</span>
                </div>
                <h3 className="font-headline-md text-on-surface mb-3 group-hover:text-white">
                  {feat.title}
                </h3>
                <p className="text-on-surface-variant group-hover:text-white/90">{feat.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-20 md:py-section-gap overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Solusi Penerbangan Menyeluruh
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">flight_takeoff</span>
                  </div>
                  <div>
                    <h4 className="font-label-md text-on-surface">Charter Jet Privat</h4>
                    <p className="text-on-surface-variant">
                      Terbang sesuai jadwal Anda sendiri ke ratusan bandara internasional dan regional tanpa antre.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">airline_seat_individual_suite</span>
                  </div>
                  <div>
                    <h4 className="font-label-md text-on-surface">Akses Lounge &amp; Terminal VIP</h4>
                    <p className="text-on-surface-variant">
                      Proses check-in ekspres dan ruang tunggu pribadi yang tenang sebelum pesawat Anda lepas landas.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">work</span>
                  </div>
                  <div>
                    <h4 className="font-label-md text-on-surface">Penerbangan Korporat</h4>
                    <p className="text-on-surface-variant">
                      Solusi perjalanan udara terjadwal maupun mendadak bagi jajaran direksi, delegasi, dan tamu VIP Anda.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src={AVIATION_SERVICE_IMAGE}
                alt="Kabin pesawat jet eksekutif Minara"
                className="rounded-24 shadow-2xl w-full h-[420px] md:h-[580px] object-cover"
              />
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-section-gap bg-inverse-surface text-inverse-on-surface">
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-white mb-4">Cara Kerja</h2>
            <p className="text-surface-variant">Perjalanan eksklusif disederhanakan dalam tiga langkah mudah.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-0.5 border-t-2 border-dashed border-primary/30" />
            {[
              {
                step: '1',
                title: 'Pilih Rute & Pesawat',
                desc: 'Tentukan bandara asal, tujuan, tanggal terbang, serta kelas jet melalui antarmuka yang intuitif.',
              },
              {
                step: '2',
                title: 'Boarding di Terminal VIP',
                desc: 'Terima e-boarding pass dan nikmati akses jalur cepat langsung menuju pesawat Anda.',
              },
              {
                step: '3',
                title: 'Nikmati Penerbangan',
                desc: 'Bersantai di kabin jet premium kami dan tiba di tujuan dengan aman, cepat, serta nyaman.',
              },
            ].map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 120} className="text-center space-y-6 relative z-10">
                <div className="w-24 h-24 rounded-full bg-primary border-8 border-white/10 mx-auto flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                  {item.step}
                </div>
                <h3 className="font-headline-md text-white">{item.title}</h3>
                <p className="text-surface-variant">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-section-gap">
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop">
          <h2 className="font-headline-lg text-center mb-16">Apa Kata Klien Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal
                key={item.name}
                delayMs={idx * 100}
                className="bg-white p-8 rounded-24 shadow-sm border border-outline-variant/30 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex text-primary mb-4">
                    {[...Array(5)].map((_, idxStar) => (
                      <span key={idxStar} className="material-symbols-outlined material-symbols-filled">
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body-md italic text-on-surface mb-8">"{item.quote}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-label-md text-on-surface">{item.name}</div>
                    <div className="text-label-sm text-on-surface-variant">{item.role}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* App Download */}
      <section className="py-20 md:py-section-gap bg-primary overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-white">
          <div className="space-y-8">
            <h2 className="font-display-lg text-display-lg-mobile md:text-headline-lg">
              Penerbangan Eksekutif dalam Genggaman Anda
            </h2>
            <p className="font-body-lg text-white/85">
              Unduh aplikasi Minara untuk pemesanan charter satu sentuhan, pelacakan penerbangan langsung, dan penawaran rute eksklusif.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/pesan')}
                className="flex items-center gap-3 bg-black text-white px-6 py-3.5 rounded-xl hover:scale-105 transition-transform shadow-lg"
              >
                <svg
                  className="w-7 h-7 fill-current shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] uppercase opacity-75">Unduh di</div>
                  <div className="text-base font-bold leading-none">App Store</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => navigate('/pesan')}
                className="flex items-center gap-3 bg-black text-white px-6 py-3.5 rounded-xl hover:scale-105 transition-transform shadow-lg"
              >
                <svg
                  className="w-7 h-7 shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.226-.994.61-1.34z"
                  />
                  <path
                    fill="#34A853"
                    d="M17.212 8.581L13.793 12l3.419 3.419 3.861-2.206c.964-.551.964-1.875 0-2.426l-3.861-2.206z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M17.212 15.419L13.793 12 3.61 22.186c.385.349.946.428 1.54.088l12.062-6.855z"
                  />
                  <path
                    fill="#EA4335"
                    d="M3.61 1.814l10.183 10.186 3.419-3.419L5.15 1.726c-.594-.34-1.155-.261-1.54.088z"
                  />
                </svg>
                <div className="text-left">
                  <div className="text-[10px] uppercase opacity-75">Tersedia di</div>
                  <div className="text-base font-bold leading-none">Google Play</div>
                </div>
              </button>
            </div>
          </div>
          <div className="relative">
            <img
              src={APP_MOCKUP_IMAGE}
              alt="Tampilan aplikasi mobile Minara"
              className="mx-auto w-[280px] md:w-[320px] rounded-24 shadow-2xl animate-float-slow"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 md:py-section-gap">
        <div className="max-w-3xl mx-auto px-margin-mobile">
          <h2 className="font-headline-lg text-center mb-12">Pertanyaan yang Sering Diajukan</h2>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="border border-outline-variant/60 rounded-24 overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className={`w-full flex justify-between items-center p-6 text-left transition-colors ${
                      isOpen ? 'bg-primary-container/10' : 'hover:bg-surface-container'
                    }`}
                  >
                    <span className="font-label-md text-on-surface pr-4">{faq.q}</span>
                    <span
                      className={`material-symbols-outlined text-primary transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      expand_more
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="p-6 pt-2 text-on-surface-variant bg-surface-container/30">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="pb-20 md:pb-section-gap px-margin-mobile">
        <div className="max-w-container-max mx-auto bg-inverse-surface rounded-[40px] p-10 md:p-20 relative overflow-hidden text-center">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-headline-lg text-white">Dapatkan Penawaran Perjalanan Eksklusif</h2>
            <p className="text-surface-variant font-body-lg">
              Berlangganan buletin kami dan nikmati potongan 15% untuk pemesanan pertama Anda bersama Minara.
            </p>
            {subscribed ? (
              <div className="inline-flex items-center gap-2 bg-primary/20 text-primary-fixed px-6 py-4 rounded-full font-label-md">
                <span className="material-symbols-outlined">check_circle</span>
                Terima kasih! Kode promo 15% telah dikirim ke email Anda.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-4 pt-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Alamat email Anda"
                  className="flex-grow h-14 md:h-16 px-8 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/45 focus:ring-2 focus:ring-primary"
                />
                <button
                  type="submit"
                  className="h-14 md:h-16 px-10 rounded-full bg-primary text-white font-label-md hover:bg-primary-container transition-colors shadow-xl"
                >
                  Berlangganan
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
