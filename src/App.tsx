import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { BookingProvider } from './context/BookingContext';
import { BookJourneyPage } from './pages/BookJourneyPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { LandingPage } from './pages/LandingPage';
import { PassengerDetailsPage } from './pages/PassengerDetailsPage';
import { PaymentPage } from './pages/PaymentPage';

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
};

const AnimatedRoutes: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="flex-1 animate-page-enter">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/destinasi" element={<DestinationsPage />} />
        <Route path="/pesan" element={<BookJourneyPage />} />
        <Route path="/penumpang" element={<PassengerDetailsPage />} />
        <Route path="/pembayaran" element={<PaymentPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BookingProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-background text-on-background overflow-x-hidden">
          <Navbar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </BookingProvider>
  );
};

export default App;
