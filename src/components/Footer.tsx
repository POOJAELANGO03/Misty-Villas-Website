import {MapPin, MessageCircle, Phone} from 'lucide-react';
import {buildWhatsAppUrl, CONTACT_INFO} from '../data/villaData';
import {ResilientImage} from './ResilientImage';

export function Footer() {
  return (
    <footer className="bg-[#141A17] text-white py-12 border-t border-[#242D28]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-white p-1 shrink-0">
              <ResilientImage
                src={CONTACT_INFO.logoSrc}
                alt="Delight Stays logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-white">
                {CONTACT_INFO.brandName}
              </p>
              <p className="text-xs text-white/70">
                by {CONTACT_INFO.parentBrand} · {CONTACT_INFO.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href={CONTACT_INFO.telHref}
              className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4AE6A]" aria-hidden="true" />
              Call Us
            </a>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
              WhatsApp
            </a>

            <a
              href={CONTACT_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#D4AE6A]" aria-hidden="true" />
              Google Maps
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            &copy; {new Date().getFullYear()} {CONTACT_INFO.brandName} by{' '}
            {CONTACT_INFO.parentBrand}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#residences" className="hover:text-white transition-colors">
              Residences
            </a>
            <a href="#amenities" className="hover:text-white transition-colors">
              Amenities
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Location &amp; Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
