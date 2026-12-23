import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookingStepper } from '../components/BookingStepper';
import { useBooking } from '../context/BookingContext';
import { PAYMENT_BG_IMAGE } from '../data/minaraData';

export const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    booking,
    updateBooking,
    selectedVehicle,
    serviceFeeUsd,
    totalUsd,
    formatIdr,
    resetBooking,
  } = useBooking();

  const [cardholder, setCardholder] = useState(booking.fullName || '');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  const handleCardNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    const parts = digits.match(/.{1,4}/g) ?? [];
    setCardNumber(parts.join(' '));
  };

  const handleExpiryChange = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      setExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setExpiry(digits);
    }
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `MNR-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedCode(randomCode);
  };

  const baseFareUsd = totalUsd - serviceFeeUsd;

  return (
    <main className="relative min-h-[calc(100vh-80px)] flex flex-col items-center py-12 md:py-20 overflow-hidden">
      <div
        className="absolute inset-0 -z-20 opacity-20 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url('${PAYMENT_BG_IMAGE}')` }}
      />

      <div className="w-full max-w-[1040px] px-margin-mobile sm:px-8 lg:px-margin-desktop z-10">
        <BookingStepper currentStep={3} />

        <div className="glass-card rounded-[24px] overflow-hidden flex flex-col lg:flex-row shadow-xl">
          {/* Left Column: Booking Summary */}
          <div className="lg:w-2/5 p-6 md:p-stack-lg bg-surface-container-low/70 border-b lg:border-b-0 lg:border-r border-white/40">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-stack-md">
              Ringkasan Pemesanan
            </h2>
            <div className="space-y-stack-md">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/70">
                <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-surface">
                  <img
                    src={selectedVehicle.image}
                    alt={selectedVehicle.modelName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-label-sm text-primary uppercase tracking-widest">
                    Pesawat Terpilih
                  </p>
                  <p className="font-headline-md text-[18px] text-on-surface leading-tight">
                    {selectedVehicle.modelName}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 text-on-surface-variant">
                    <span className="material-symbols-outlined text-[18px]">person</span>
                    <span className="text-xs font-semibold">
                      {booking.passengers} Penumpang • {booking.tripType === 'round-trip' ? 'Pulang Pergi' : 'Sekali Jalan'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 py-4 border-y border-outline-variant/30 text-sm">
                <div className="flex justify-between items-start gap-4">
                  <span className="text-on-surface-variant">Dari</span>
                  <span className="font-semibold text-on-surface text-right">{booking.pickup}</span>
                </div>
                <div className="flex justify-between items-start gap-4">
                  <span className="text-on-surface-variant">Tujuan</span>
                  <span className="font-semibold text-on-surface text-right">{booking.dropoff}</span>
                </div>
                <div className="flex justify-between items-center gap-4">
                  <span className="text-on-surface-variant">Jadwal</span>
                  <span className="font-semibold text-on-surface">
                    {booking.date} · {booking.time}
                  </span>
                </div>
                {booking.fullName && (
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-on-surface-variant">Penumpang</span>
                    <span className="font-semibold text-on-surface">{booking.fullName}</span>
                  </div>
                )}
              </div>

              <div className="pt-2 space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant">Tarif Dasar &amp; Tambahan</span>
                  <span className="text-on-surface font-medium">{formatIdr(baseFareUsd)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-on-surface-variant">Biaya Layanan</span>
                  <span className="text-on-surface font-medium">{formatIdr(serviceFeeUsd)}</span>
                </div>
                <div className="flex justify-between items-center pt-3 mt-2 border-t border-primary/20">
                  <span className="font-headline-md text-[18px] text-on-surface">Total Bayar</span>
                  <span className="font-headline-md text-[22px] text-primary font-bold">
                    {formatIdr(totalUsd)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Payment Form */}
          <div className="lg:w-3/5 p-6 md:p-stack-lg">
            <div className="mb-stack-lg">
              <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
                Pembayaran Aman
              </h1>
              <p className="text-on-surface-variant">
                Pilih metode pembayaran pilihan Anda dan selesaikan konfirmasi pemesanan.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-stack-lg">
              {[
                { id: 'card' as const, label: 'Kartu', icon: 'credit_card' },
                { id: 'qris' as const, label: 'QRIS / VA', icon: 'qr_code_2' },
                { id: 'apple-pay' as const, label: 'Apple Pay', icon: 'apps' },
              ].map((method) => {
                const active = booking.paymentMethod === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => updateBooking({ paymentMethod: method.id })}
                    className={`flex flex-col items-center justify-center gap-2 py-4 rounded-xl border-2 transition-all ${
                      active
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-transparent bg-surface-container-highest/60 text-on-surface-variant hover:bg-surface-container-highest'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined ${
                        active ? 'material-symbols-filled text-primary' : ''
                      }`}
                    >
                      {method.icon}
                    </span>
                    <span className={`text-label-sm ${active ? 'font-bold text-primary' : ''}`}>
                      {method.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleConfirm} className="space-y-stack-md">
              {booking.paymentMethod === 'card' ? (
                <>
                  <div>
                    <label className="block text-label-md text-on-surface mb-2" htmlFor="cardholder">
                      Nama Pemegang Kartu
                    </label>
                    <input
                      id="cardholder"
                      type="text"
                      required
                      value={cardholder}
                      onChange={(e) => setCardholder(e.target.value)}
                      placeholder="Nama sesuai kartu"
                      className="w-full h-14 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md text-on-surface mb-2" htmlFor="cardnumber">
                      Nomor Kartu
                    </label>
                    <div className="relative">
                      <input
                        id="cardnumber"
                        type="text"
                        required
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        placeholder="0000 0000 0000 0000"
                        className="w-full h-14 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                        credit_card
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-stack-md">
                    <div>
                      <label className="block text-label-md text-on-surface mb-2" htmlFor="expiry">
                        Masa Berlaku
                      </label>
                      <input
                        id="expiry"
                        type="text"
                        required
                        value={expiry}
                        onChange={(e) => handleExpiryChange(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full h-14 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                    <div>
                      <label className="block text-label-md text-on-surface mb-2" htmlFor="cvv">
                        CVV
                      </label>
                      <input
                        id="cvv"
                        type="password"
                        required
                        maxLength={4}
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="•••"
                        className="w-full h-14 px-4 rounded-xl bg-surface-container-lowest border border-outline-variant/50 text-body-md focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="p-6 rounded-2xl bg-surface-container-low border border-outline-variant/40 text-center space-y-2">
                  <span className="material-symbols-outlined text-4xl text-primary">
                    {booking.paymentMethod === 'qris' ? 'qr_code_2' : 'contactless'}
                  </span>
                  <p className="font-label-md text-on-surface">
                    {booking.paymentMethod === 'qris'
                      ? 'Pembayaran Instan QRIS / Virtual Account'
                      : 'Pembayaran Instan Apple Pay'}
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Kode pembayaran akan ditampilkan otomatis setelah Anda menekan tombol konfirmasi.
                  </p>
                </div>
              )}

              <div className="pt-2">
                <label className="flex items-start gap-3 mb-6 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-outline text-primary focus:ring-primary/20"
                  />
                  <span className="text-label-sm text-on-surface-variant">
                    Saya menyetujui <span className="text-primary underline">Syarat &amp; Ketentuan</span> serta{' '}
                    <span className="text-primary underline">Kebijakan Pembatalan</span> Minara.
                  </span>
                </label>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/penumpang')}
                    className="sm:w-1/3 h-14 border border-outline-variant text-on-surface-variant rounded-xl font-label-md hover:bg-surface-container transition-colors"
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    className="sm:w-2/3 h-14 bg-gradient-to-r from-[#18C29C] to-[#10A383] text-white font-headline-md text-[17px] rounded-xl shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                      lock
                    </span>
                    Konfirmasi &amp; Bayar {formatIdr(totalUsd)}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-stack-lg text-center max-w-md mx-auto">
          <p className="text-label-sm text-on-surface-variant flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[16px]">info</span>
            Koneksi Anda ke Minara dilindungi enkripsi SSL 256-bit untuk menjaga keamanan data pribadi dan transaksi.
          </p>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmedCode && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[24px] max-w-md w-full p-8 text-center space-y-5 shadow-2xl animate-modal-pop">
            <div className="w-16 h-16 rounded-full bg-primary/15 text-primary mx-auto flex items-center justify-center">
              <span className="material-symbols-outlined text-4xl">check_circle</span>
            </div>
            <h2 className="font-headline-lg text-on-surface">Pemesanan Berhasil!</h2>
            <p className="text-on-surface-variant text-sm">
              Terima kasih, <span className="font-semibold text-on-surface">{booking.fullName || 'Pelanggan Minara'}</span>. Penerbangan dengan{' '}
              <span className="font-semibold text-on-surface">{selectedVehicle.modelName}</span> telah dijadwalkan untuk perjalanan udara Anda.
            </p>
            <div className="bg-surface-container-low rounded-xl p-4">
              <div className="text-xs text-on-surface-variant uppercase tracking-widest mb-1">
                Kode Booking
              </div>
              <div className="font-headline-md text-primary font-extrabold tracking-wider">
                {confirmedCode}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setConfirmedCode(null);
                resetBooking();
                navigate('/');
              }}
              className="w-full h-12 bg-primary text-white rounded-xl font-label-md hover:bg-on-primary-fixed-variant transition-colors"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      )}
    </main>
  );
};
