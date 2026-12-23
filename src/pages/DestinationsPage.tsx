import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { DESTINATIONS, Destination } from '../data/minaraData';
import { useBooking } from '../context/BookingContext';

const FILTERS = [
  'Semua',
  'Indonesia',
  'Asia Tenggara',
  'Pulau & Pantai',
  'Budaya & Alam',
  'Kota Modern',
] as const;

export const DestinationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateBooking } = useBooking();
  const [selectedFilter, setSelectedFilter] = useState<(typeof FILTERS)[number]>('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const matchesFilter =
        selectedFilter === 'Semua' ||
        dest.region === selectedFilter ||
        dest.category === selectedFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q) ||
        dest.tagline.toLowerCase().includes(q);
      return matchesFilter && matchesQuery;
    });
  }, [selectedFilter, query]);

  const indonesiaDestinations = useMemo(
    () => filtered.filter((d) => d.region === 'Indonesia'),
    [filtered]
  );

  const seaDestinations = useMemo(
    () => filtered.filter((d) => d.region === 'Asia Tenggara'),
    [filtered]
  );

  const handleBookDestination = (dest: Destination) => {
    updateBooking({
      dropoff: `Bandara Tujuan ${dest.name}, ${dest.country}`,
    });
    navigate('/pesan');
  };

  const renderCard = (dest: Destination, idx: number) => (
    <Reveal
      key={dest.id}
      delayMs={(idx % 4) * 80}
      className="group relative bg-surface-container-lowest rounded-[24px] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
    >
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={dest.image}
          alt={dest.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      <div className="absolute top-4 left-4 flex gap-2">
        <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
          {dest.region}
        </span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <p className="text-xs text-white/80 mb-1">
          {dest.country} • {dest.category}
        </p>
        <div className="flex justify-between items-end gap-2">
          <div>
            <h3 className="font-headline-md text-headline-md mb-0.5">{dest.name}</h3>
            <p className="font-label-md text-primary-fixed text-sm">{dest.priceLabel}</p>
          </div>
          <button
            type="button"
            onClick={() => handleBookDestination(dest)}
            className="bg-primary-container text-on-primary-container px-4 py-2 rounded-xl font-label-md text-xs hover:brightness-105 active:scale-95 transition-all whitespace-nowrap"
          >
            Pesan
          </button>
        </div>
      </div>
    </Reveal>
  );

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="pt-14 md:pt-20 pb-10 px-margin-mobile sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto text-center">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary-container/15 text-primary font-label-sm mb-6 uppercase tracking-widest">
          Pesona Nusantara &amp; Asia Tenggara
        </div>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-inverse-surface mb-6">
          Destinasi Wisata Indonesia &amp; Sekitarnya
        </h1>
        <p className="max-w-2xl mx-auto font-body-lg text-body-lg text-on-surface-variant">
          Jelajahi keindahan alam dan budaya terbaik di Indonesia, lengkap dengan rute penerbangan pilihan menuju destinasi unggulan di Asia Tenggara.
        </p>
      </header>

      {/* Filter & Search Bar */}
      <section className="px-margin-mobile sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto mb-12">
        <div className="glass-card rounded-24 md:rounded-full px-6 md:px-8 py-4 flex flex-col lg:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 rounded-full font-label-md text-sm whitespace-nowrap transition-colors ${
                  selectedFilter === cat
                    ? 'bg-primary text-white'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari destinasi wisata..."
              className="w-full pl-12 pr-4 py-2.5 rounded-full border-none bg-surface-container text-body-md focus:ring-2 focus:ring-primary/25"
            />
          </div>
        </div>
      </section>

      {/* Destinations Content */}
      <section className="px-margin-mobile sm:px-8 lg:px-margin-desktop max-w-container-max mx-auto pb-24 space-y-16">
        {filtered.length === 0 ? (
          <div className="text-center py-20 glass-card rounded-24">
            <span className="material-symbols-outlined text-5xl text-outline mb-3">
              travel_explore
            </span>
            <h3 className="font-headline-md text-on-surface mb-2">Destinasi tidak ditemukan</h3>
            <p className="text-on-surface-variant mb-6">
              Coba kata kunci lain atau ubah filter kategori di atas.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedFilter('Semua');
                setQuery('');
              }}
              className="px-6 py-2.5 bg-primary text-white rounded-full font-label-md"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <>
            {indonesiaDestinations.length > 0 && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      Wisata Populer Indonesia
                    </h2>
                    <p className="text-on-surface-variant">
                      Pilihan destinasi eksotis Nusantara dari Bali, Jawa Timur, hingga Nusa Tenggara.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {indonesiaDestinations.map((dest, idx) => renderCard(dest, idx))}
                </div>
              </div>
            )}

            {seaDestinations.length > 0 && (
              <div className="space-y-6 pt-4 border-t border-outline-variant/40">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <span className="text-label-sm text-primary uppercase tracking-widest">
                      Rute Regional Pilihan
                    </span>
                    <h2 className="font-headline-md text-headline-md md:text-[28px] text-on-surface mt-1">
                      Destinasi Asia Tenggara
                    </h2>
                    <p className="text-on-surface-variant">
                      Terhubung langsung dengan pusat bisnis dan wisata favorit di Asia Tenggara.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {seaDestinations.map((dest, idx) => renderCard(dest, idx))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};
