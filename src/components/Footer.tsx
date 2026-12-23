import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-highest mt-auto">
      <div className="max-w-container-max mx-auto px-margin-mobile sm:px-8 lg:px-margin-desktop py-stack-lg">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          <div className="space-y-4 max-w-sm">
            <div className="font-headline-md text-headline-md font-extrabold text-on-surface">
              MINARA
            </div>
            <p className="text-on-surface-variant">
              Mendefinisikan ulang standar penerbangan eksekutif dan charter pesawat privat di seluruh dunia. Keselamatan dan kenyamanan terbang Anda adalah prioritas utama kami.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-16">
            <div className="space-y-3">
              <h4 className="font-label-md text-primary">Perusahaan</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/#layanan" className="text-on-surface-variant hover:text-primary transition-colors">
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link to="/pesan" className="text-on-surface-variant hover:text-primary transition-colors">
                    Armada Kami
                  </Link>
                </li>
                <li>
                  <Link to="/destinasi" className="text-on-surface-variant hover:text-primary transition-colors">
                    Destinasi
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-label-md text-primary">Bantuan</h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/#faq" className="text-on-surface-variant hover:text-primary transition-colors">
                    Pusat Bantuan
                  </Link>
                </li>
                <li>
                  <Link to="/pesan" className="text-on-surface-variant hover:text-primary transition-colors">
                    Hubungi Kami
                  </Link>
                </li>
                <li>
                  <a href="#privasi" className="text-on-surface-variant hover:text-primary transition-colors">
                    Privasi
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-label-md text-primary">Terhubung</h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram Minara"
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface hover:text-primary hover:-translate-y-0.5 transition-all"
                >
                  <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X (Twitter) Minara"
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface hover:text-primary hover:-translate-y-0.5 transition-all"
                >
                  <svg className="w-[17px] h-[17px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Minara"
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface hover:text-primary hover:-translate-y-0.5 transition-all"
                >
                  <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube Minara"
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface hover:text-primary hover:-translate-y-0.5 transition-all"
                >
                  <svg className="w-[19px] h-[19px] fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-outline-variant/40 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-body-md text-body-md text-on-surface-variant">
            © 2026 Minara Transport Global. Seluruh hak cipta dilindungi.
          </div>
          <div className="flex flex-wrap gap-6 md:gap-8">
            <a href="#privacy" className="text-on-surface-variant hover:text-primary transition-colors text-sm">
              Kebijakan Privasi
            </a>
            <a href="#terms" className="text-on-surface-variant hover:text-primary transition-colors text-sm">
              Syarat &amp; Ketentuan
            </a>
            <a href="#cookies" className="text-on-surface-variant hover:text-primary transition-colors text-sm">
              Pengaturan Cookie
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
