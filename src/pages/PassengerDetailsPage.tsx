import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingStepper } from '../components/BookingStepper';
import { useBooking } from '../context/BookingContext';

export const PassengerDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { booking, updateBooking, selectedVehicle, totalUsd, formatIdr } = useBooking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/pembayaran');
  };

  return (
    <main className="relative min-h-[calc(100vh-80px)] py-10 md:py-16 px-margin-mobile sm:px-8 lg:px-margin-desktop">
      <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* Left Side: Summary / Context */}
        <div className="lg:col-span-5 space-y-stack-lg">
          <div className="space-y-stack-md">
            <h1 className="font-display-lg text-display-lg-mobile md:text-[52px] md:leading-[60px] text-on-surface">
              Konfirmasi <br />
              <span className="text-primary">Perjalanan Anda</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              Lengkapi data penumpang utama untuk memastikan proses penjemputan berjalan lancar dan sesuai standar layanan Minara.
            </p>
          </div>

          <div className="glass-card rounded-xl p-stack-lg border-l-4 border-primary">
            <h3 className="font-label-sm uppercase tracking-widest text-primary mb-stack-md">
              Ringkasan Perjalanan
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <div>
                  <p className="font-label-md text-on-surface">{booking.pickup}</p>
                  <p className="text-xs text-on-surface-variant">Bandara Keberangkatan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">flight_land</span>
                <div>
                  <p className="font-label-md text-on-surface">{booking.dropoff}</p>
                  <p className="text-xs text-on-surface-variant">Bandara Tujuan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">flight</span>
                <div>
                  <p className="font-label-md text-on-surface">{selectedVehicle.modelName}</p>
                  <p className="text-xs text-on-surface-variant">
                    Kelas {selectedVehicle.name} • {booking.passengers} Penumpang
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">calendar_today</span>
                <div>
                  <p className="font-label-md text-on-surface">
                    {booking.date} • {booking.time}
                  </p>
                  <p className="text-xs text-on-surface-variant">Jadwal Keberangkatan</p>
                </div>
              </div>
              <div className="pt-3 border-t border-outline-variant/40 flex justify-between items-center">
                <span className="text-sm text-on-surface-variant">Estimasi Total</span>
                <span className="font-headline-md text-primary font-bold">
                  {formatIdr(totalUsd)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Passenger Form */}
        <div className="lg:col-span-7">
          <div className="glass-card rounded-[24px] p-6 md:p-12 space-y-stack-lg shadow-xl">
            <BookingStepper currentStep={2} />

            <form onSubmit={handleSubmit} className="space-y-stack-lg">
              <div className="space-y-gutter">
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Informasi Penumpang
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                  <div className="space-y-2 col-span-full">
                    <label className="font-label-md text-on-surface-variant" htmlFor="fullName">
                      Nama Lengkap
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                        person
                      </span>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={booking.fullName}
                        onChange={(e) => updateBooking({ fullName: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-label-md text-on-surface-variant" htmlFor="email">
                      Alamat Email
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                        mail
                      </span>
                      <input
                        id="email"
                        type="email"
                        required
                        value={booking.email}
                        onChange={(e) => updateBooking({ email: e.target.value })}
                        placeholder="nama@email.com"
                        className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="font-label-md text-on-surface-variant" htmlFor="phone">
                      Nomor Telepon / WhatsApp
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                        call
                      </span>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={booking.phone}
                        onChange={(e) => updateBooking({ phone: e.target.value })}
                        placeholder="+62 812 3456 7890"
                        className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-stack-md pt-stack-md border-t border-surface-container-highest">
                <h2 className="font-headline-md text-headline-md text-on-surface">
                  Permintaan Khusus
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
                  <label className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={booking.childSeat}
                      onChange={(e) => updateBooking({ childSeat: e.target.checked })}
                      className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <div className="flex flex-col">
                      <span className="font-label-md text-on-surface">Kursi Anak</span>
                      <span className="text-xs text-on-surface-variant">
                        Kursi keselamatan bayi/balita (+Rp 155 rb)
                      </span>
                    </div>
                  </label>

                  <label className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer">
                    <input
                      type="checkbox"
                      checked={booking.extraLuggage}
                      onChange={(e) => updateBooking({ extraLuggage: e.target.checked })}
                      className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <div className="flex flex-col">
                      <span className="font-label-md text-on-surface">Bagasi Ekstra</span>
                      <span className="text-xs text-on-surface-variant">
                        Untuk lebih dari 2 koper besar (+Rp 186 rb)
                      </span>
                    </div>
                  </label>

                  <label className="flex items-center gap-4 p-4 rounded-xl border border-outline-variant hover:bg-surface-container-low transition-colors cursor-pointer col-span-full">
                    <input
                      type="checkbox"
                      checked={booking.meetAndGreet}
                      onChange={(e) => updateBooking({ meetAndGreet: e.target.checked })}
                      className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                    />
                    <div className="flex flex-col">
                      <span className="font-label-md text-on-surface">Akses VIP Lounge &amp; Fast Track</span>
                      <span className="text-xs text-on-surface-variant">
                        Pendampingan khusus &amp; ruang tunggu eksekutif sebelum boarding (+Rp 232 rb)
                      </span>
                    </div>
                  </label>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="font-label-md text-on-surface-variant" htmlFor="notes">
                    Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="notes"
                    rows={2}
                    value={booking.notes}
                    onChange={(e) => updateBooking({ notes: e.target.value })}
                    placeholder="Preferensi hidangan kabin, nomor paspor, dll..."
                    className="w-full p-4 bg-surface-container-lowest border-outline-variant rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/pesan')}
                  className="flex-1 h-14 px-6 border border-primary text-primary font-label-md rounded-xl hover:bg-primary/5 transition-all"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className="flex-[2] h-14 px-8 bg-gradient-to-r from-primary to-[#10A383] text-white font-label-md rounded-xl shadow-lg hover:-translate-y-0.5 transition-all"
                >
                  Lanjut ke Pembayaran
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};
