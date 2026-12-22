import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DESTINATIONS, Destination } from '../data/minaraData';
import { useBooking } from '../context/BookingContext';

const CATEGORIES = ['Semua', 'Internasional', 'Domestik', 'Pesisir', 'Perkotaan'] as const;

export const DestinationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { updateBooking } = useBooking();
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const matchesCategory =
        selectedCategory === 'Semua' || dest.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.tagline.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const handleBookDestination = (dest: Destination) => {
    updateBooking({
      dropoff: `Pusat Kota ${dest.name}, ${dest.country}`,
    });
    navigate('/pesan');
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="pt-16 md:pt-24 pb-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
        <div className="inline-block px-4 py-1.5 rounded-full bg-primary-container/15 text-primary font-label-sm mb-6 uppercase tracking-widest">
          Jaringan Global Premium
        </div>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-inverse-surface mb-6">
          Jelajahi Semua Destinasi
        </h1>
        <p className="max-w-2xl mx-auto font-body-lg text-body-lg text-on-surface-variant">
          Dari pusat bisnis metropolitan hingga pesisir yang tenang, temukan pilihan destinasi terbaik kami yang dirancang bagi pelancong modern.
        </p>
      </header>

      {/* Filter & Search Bar */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-12">
        <div className="glass-card rounded-24 md:rounded-full px-6 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full font-label-md text-label-md whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-primary text-white'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kota atau negara..."
              className="w-full pl-12 pr-4 py-2.5 rounded-full border-none bg-surface-container text-body-md focus:ring-2 focus:ring-primary/25"
            />
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto pb-24">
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
                setSelectedCategory('Semua');
                setQuery('');
              }}
              className="px-6 py-2.5 bg-primary text-white rounded-full font-label-md"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((dest) => (
              <div
                key={dest.id}
                className="group relative bg-surface-container-lowest rounded-[24px] overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold">
                    {dest.category}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-xs text-white/75 mb-1">{dest.country}</p>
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
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
