import {useCallback, useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_ITEMS, type GalleryCategory} from '../data/villaData';
import {ResilientImage} from './ResilientImage';

const FILTER_TABS: {id: GalleryCategory; label: string}[] = [
  {id: 'all', label: 'All Spaces'},
  {id: 'exterior-pool', label: 'Exterior & Pool'},
  {id: 'bedrooms-living', label: 'Bedrooms & Living'},
  {id: 'terrace-views', label: 'Terrace & Views'},
  {id: 'games-baths', label: 'Games & Baths'},
];

export function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-20 bg-[#F5F6F4] border-b border-[#E5E4DF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#B68D40] mb-2">
              Property Photo Tour
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A17] [text-wrap:balance]">
              Inside The Misty Villas
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter villa photos by space"
            className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#E5E4DF] rounded-xl self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A2E] ${
                    isSelected
                      ? 'bg-[#163A2E] text-white'
                      : 'text-[#4A554E] hover:text-[#141A17] hover:bg-[#F5F6F4]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Responsive Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item, idx) => {
            const isFeaturedWide =
              activeFilter === 'all' && item.id === 'facade-clean';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative text-left rounded-2xl overflow-hidden border border-[#E5E4DF] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A2E] ${
                  isFeaturedWide ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="h-64 sm:h-72 w-full overflow-hidden bg-[#EAECE8]">
                  <ResilientImage
                    src={item.src}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      item.id === 'facade-branded' ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>

                <div className="p-4 sm:p-5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold text-[#141A17] truncate">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#59645D] line-clamp-2">
                      {item.subtitle}
                    </p>
                  </div>
                  <span
                    className="w-9 h-9 rounded-lg border border-[#E5E4DF] bg-[#F5F6F4] flex items-center justify-center text-[#4A554E] group-hover:text-[#163A2E] group-hover:border-[#163A2E] transition-colors shrink-0"
                    aria-hidden="true"
                  >
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/92 flex flex-col justify-between p-4 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 text-white max-w-[1200px] w-full mx-auto">
            <div className="min-w-0">
              <p className="text-xs text-white/70 tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredItems.length).padStart(2, '0')}
              </p>
              <h3 className="font-display text-2xl font-semibold truncate">
                {activePhoto.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 min-h-0">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="absolute left-0 sm:left-4 z-10 w-11 h-11 rounded-lg bg-black/60 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] max-w-full object-contain rounded-xl"
            />

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="absolute right-0 sm:right-4 z-10 w-11 h-11 rounded-lg bg-black/60 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <p className="text-center text-sm text-white/80 max-w-xl mx-auto">
            {activePhoto.subtitle}
          </p>
        </div>
      )}
    </section>
  );
}
