import {MapPin, MessageCircle, Phone} from 'lucide-react';
import {buildWhatsAppUrl, CONTACT_INFO} from '../data/villaData';

export function QuickContactDock() {
  return (
    <aside
      aria-label="Direct Call, WhatsApp, and Map navigation"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2 p-1.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#DCDCD5] shadow-lg"
    >
      <a
        href={CONTACT_INFO.telHref}
        aria-label="Call The Misty Villas"
        title="Call The Misty Villas"
        className="inline-flex items-center justify-center gap-2 h-11 px-3.5 rounded-lg bg-[#163A2E] hover:bg-[#102B22] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A2E]"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">Call</span>
      </a>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp The Misty Villas"
        title="WhatsApp The Misty Villas"
        className="inline-flex items-center justify-center gap-2 h-11 px-3.5 rounded-lg bg-[#1F7A4C] hover:bg-[#18623D] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F7A4C]"
      >
        <MessageCircle className="w-4 h-4" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <a
        href={CONTACT_INFO.mapsHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Google Maps location"
        title="Open Villa Location in Google Maps"
        className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F5F6F4] hover:bg-[#EAECE8] text-[#141A17] border border-[#E5E4DF] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A2E]"
      >
        <MapPin className="w-4 h-4 text-[#B68D40]" aria-hidden="true" />
      </a>
    </aside>
  );
}
