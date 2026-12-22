import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-highest mt-auto">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-lg">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          <div className="space-y-4 max-w-sm">
            <div className="font-headline-md text-headline-md font-extrabold text-on-surface">
              MINARA
            </div>
            <p className="text-on-surface-variant">
              Mendefinisikan ulang standar transportasi eksekutif di seluruh dunia. Keselamatan dan kenyamanan Anda adalah prioritas utama kami.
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
              <div className="flex gap-3">
                <a
                  href="#share"
                  aria-label="Bagikan Minara"
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">share</span>
                </a>
                <a
                  href="#support"
                  aria-label="Dukungan 24/7"
                  className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-on-surface hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">support_agent</span>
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
