import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingStepper } from '../components/BookingStepper';
import { useBooking } from '../context/BookingContext';
import { BOOKING_BG_IMAGE, VEHICLE_CLASSES } from '../data/minaraData';

export const BookJourneyPage: React.FC = () => {
  const navigate = useNavigate();
  const { booking, updateBooking, formatIdr } = useBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/penumpang');
  };

  return (
    <main className="relative min-h-[calc(100vh-80px)] overflow-hidden py-10 md:py-12 px-margin-mobile sm:px-8 lg:px-margin-desktop">
      <div
        className="absolute top-0 right-0 w-1/2 h-full -z-10 opacity-20 md:opacity-35 pointer-events-none hidden lg:block bg-cover bg-center"
        style={{ backgroundImage: `url('${BOOKING_BG_IMAGE}')` }}
      />

      <div className="max-w-3xl mx-auto">
        <BookingStepper currentStep={1} />

        <div className="glass-card rounded-[24px] p-6 md:p-12 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-stack-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  Detail Penerbangan
                </h1>
                <p className="font-body-md text-on-surface-variant">
                  Tentukan bandara rute, jadwal terbang, dan kelas pesawat pilihan Anda.
                </p>
              </div>

              <div className="inline-flex rounded-full bg-surface-container p-1 self-start">
                <button
                  type="button"
                  onClick={() => updateBooking({ tripType: 'one-way' })}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    booking.tripType === 'one-way'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-on-surface-variant'
                  }`}
                >
                  Sekali Jalan
                </button>
                <button
                  type="button"
                  onClick={() => updateBooking({ tripType: 'round-trip' })}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    booking.tripType === 'round-trip'
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-on-surface-variant'
                  }`}
                >
                  Pulang Pergi
                </button>
              </div>
            </div>

            {/* Pickup & Dropoff */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="space-y-2">
                <label className="font-label-md text-on-surface" htmlFor="pickup">
                  Bandara Keberangkatan
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary">
                    flight_takeoff
                  </span>
                  <input
                    id="pickup"
                    type="text"
                    required
                    value={booking.pickup}
                    onChange={(e) => updateBooking({ pickup: e.target.value })}
                    placeholder="Masukkan bandara asal"
                    className="w-full h-14 pl-12 pr-4 bg-surface-container-low border border-outline-variant/40 rounded-xl font-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label-md text-on-surface" htmlFor="dropoff">
                  Bandara Tujuan
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary">
                    flight_land
                  </span>
                  <input
                    id="dropoff"
                    type="text"
                    required
                    value={booking.dropoff}
                    onChange={(e) => updateBooking({ dropoff: e.target.value })}
                    placeholder="Masukkan bandara tujuan"
                    className="w-full h-14 pl-12 pr-4 bg-surface-container-low border border-outline-variant/40 rounded-xl font-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>
            </div>

            {/* Date, Time, Passengers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter">
              <div className="space-y-2">
                <label className="font-label-md text-on-surface" htmlFor="date">
                  Tanggal
                </label>
                <input
                  id="date"
                  type="date"
                  required
                  value={booking.date}
                  onChange={(e) => updateBooking({ date: e.target.value })}
                  className="w-full h-14 px-4 bg-surface-container-low border border-outline-variant/40 rounded-xl font-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>
              <div className="space-y-2">
                <label className="font-label-md text-on-surface" htmlFor="time">
                  Waktu Terbang
                </label>
                <input
                  id="time"
                  type="time"
                  required
                  value={booking.time}
                  onChange={(e) => updateBooking({ time: e.target.value })}
                  className="w-full h-14 px-4 bg-surface-container-low border border-outline-variant/40 rounded-xl font-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>
              <div className="space-y-2">
                <label className="font-label-md text-on-surface" htmlFor="passengers">
                  Jumlah Penumpang
                </label>
                <input
                  id="passengers"
                  type="number"
                  min={1}
                  max={8}
                  value={booking.passengers}
                  onChange={(e) =>
                    updateBooking({ passengers: Math.max(1, Number(e.target.value) || 1) })
                  }
                  className="w-full h-14 px-4 bg-surface-container-low border border-outline-variant/40 rounded-xl font-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>
            </div>

            {/* Vehicle Selection */}
            <div className="space-y-4">
              <label className="font-label-md text-on-surface block">Pilih Kelas Pesawat</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {VEHICLE_CLASSES.map((vehicle) => {
                  const isSelected = booking.vehicleId === vehicle.id;
                  return (
                    <button
                      key={vehicle.id}
                      type="button"
                      onClick={() => updateBooking({ vehicleId: vehicle.id })}
                      className={`text-left p-5 border-2 rounded-xl flex flex-col justify-between gap-3 transition-all ${
                        isSelected
                          ? 'border-primary bg-primary/5 shadow-md'
                          : 'border-outline-variant/60 hover:border-primary/40 bg-white/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="material-symbols-outlined text-primary text-3xl">
                          {vehicle.icon}
                        </span>
                        {isSelected && (
                          <span className="material-symbols-outlined text-primary text-xl">
                            check_circle
                          </span>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-on-surface">{vehicle.name}</div>
                        <div className="text-xs text-on-surface-variant mb-2">
                          {vehicle.subtitle}
                        </div>
                        <div className="text-xs font-semibold text-primary">
                          {formatIdr(vehicle.basePriceUsd)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="bg-primary text-white px-10 py-4 rounded-xl font-label-md flex items-center gap-2 hover:bg-on-primary-fixed-variant transition-all shadow-lg shadow-primary/20"
              >
                Lanjutkan
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
};
