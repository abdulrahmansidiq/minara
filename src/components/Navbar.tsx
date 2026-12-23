import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo.png';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-label-md text-label-md transition-colors pb-1 ${
      isActive
        ? 'text-primary border-b-2 border-primary'
        : 'text-on-surface-variant hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 w-full z-50 backdrop-blur-xl bg-white/75 shadow-sm">
      <nav className="max-w-container-max mx-auto flex justify-between items-center px-margin-mobile sm:px-8 lg:px-margin-desktop py-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
        >
          <img
            src={logoImg}
            alt="Logo Minara"
            className="w-8 h-8 object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-['Exo_2',sans-serif] italic font-extrabold text-[24px] leading-none tracking-[0.08em] bg-gradient-to-r from-[#006b55] to-[#18c29c] bg-clip-text text-transparent">
            MINARA
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={navLinkClass}>
            Beranda
          </NavLink>
          <NavLink to="/destinasi" className={navLinkClass}>
            Destinasi
          </NavLink>
          <NavLink to="/pesan" className={navLinkClass}>
            Armada &amp; Rute
          </NavLink>
          <a
            href="/#layanan"
            className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors pb-1"
          >
            Layanan
          </a>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/pesan')}
            className="bg-primary-container text-on-primary-container px-5 md:px-6 py-2.5 rounded-full font-label-md text-label-md hover:opacity-85 transition-all active:scale-95 shadow-sm"
          >
            Pesan Sekarang
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-outline-variant/30 px-margin-mobile py-4 flex flex-col gap-3">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className="py-2 font-label-md text-on-surface hover:text-primary"
          >
            Beranda
          </NavLink>
          <NavLink
            to="/destinasi"
            onClick={() => setMobileOpen(false)}
            className="py-2 font-label-md text-on-surface hover:text-primary"
          >
            Destinasi
          </NavLink>
          <NavLink
            to="/pesan"
            onClick={() => setMobileOpen(false)}
            className="py-2 font-label-md text-on-surface hover:text-primary"
          >
            Armada &amp; Rute
          </NavLink>
          <a
            href="/#layanan"
            onClick={() => setMobileOpen(false)}
            className="py-2 font-label-md text-on-surface hover:text-primary"
          >
            Layanan
          </a>
        </div>
      )}
    </header>
  );
};
