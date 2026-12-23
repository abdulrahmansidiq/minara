import React, { createContext, useContext, useState } from 'react';
import { VEHICLE_CLASSES, VehicleClass } from '../data/minaraData';

export interface BookingState {
  tripType: 'one-way' | 'round-trip';
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  passengers: number;
  vehicleId: 'standard' | 'business' | 'first';
  fullName: string;
  email: string;
  phone: string;
  notes: string;
  childSeat: boolean;
  extraLuggage: boolean;
  meetAndGreet: boolean;
  paymentMethod: 'card' | 'qris' | 'apple-pay';
}

interface BookingContextValue {
  booking: BookingState;
  updateBooking: (patch: Partial<BookingState>) => void;
  selectedVehicle: VehicleClass;
  serviceFeeUsd: number;
  totalUsd: number;
  formatIdr: (usd: number) => string;
  resetBooking: () => void;
}

const DEFAULT_BOOKING: BookingState = {
  tripType: 'one-way',
  pickup: 'Bandara Internasional Soekarno-Hatta (CGK)',
  dropoff: 'Bandara Internasional Ngurah Rai, Bali (DPS)',
  date: '2026-12-28',
  time: '10:30',
  passengers: 2,
  vehicleId: 'business',
  fullName: '',
  email: '',
  phone: '',
  notes: '',
  childSeat: false,
  extraLuggage: false,
  meetAndGreet: true,
  paymentMethod: 'card',
};

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [booking, setBooking] = useState<BookingState>(DEFAULT_BOOKING);

  const updateBooking = (patch: Partial<BookingState>) => {
    setBooking((prev) => ({ ...prev, ...patch }));
  };

  const selectedVehicle =
    VEHICLE_CLASSES.find((v) => v.id === booking.vehicleId) ?? VEHICLE_CLASSES[1];

  const extrasUsd =
    (booking.childSeat ? 10 : 0) +
    (booking.extraLuggage ? 12 : 0) +
    (booking.meetAndGreet ? 15 : 0);

  const tripMultiplier = booking.tripType === 'round-trip' ? 1.85 : 1;
  const baseFareUsd = Math.round(selectedVehicle.basePriceUsd * tripMultiplier) + extrasUsd;
  const serviceFeeUsd = 12.5;
  const totalUsd = baseFareUsd + serviceFeeUsd;

  const formatIdr = (usd: number) => {
    const idr = Math.round(usd * 15500);
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(idr);
  };

  const resetBooking = () => setBooking(DEFAULT_BOOKING);

  return (
    <BookingContext.Provider
      value={{
        booking,
        updateBooking,
        selectedVehicle,
        serviceFeeUsd,
        totalUsd,
        formatIdr,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = (): BookingContextValue => {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking harus digunakan di dalam BookingProvider');
  }
  return ctx;
};
