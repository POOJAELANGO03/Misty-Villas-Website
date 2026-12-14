import {useState} from 'react';
import {CONTACT_INFO} from '../data/villaData';
import {ResilientImage} from './ResilientImage';

const HERO_SLIDES = [
  {
    id: 'poster',
    label: 'The Villa',
    src: '/assets/aistudio/IMG_9450_452f1fa6.WEBP',
    alt: 'The Misty Villas by Delight Stays exterior entrance with palm trees',
    caption: 'The Misty Villas by Delight Stays — Front Elevation',
  },
  {
    id: 'pool',
    label: 'Private Pool',
    src: '/assets/aistudio/IMG_9435_bb3cf7ea.PNG',
    alt: 'Illuminated private swimming pool and poolside gazebo at night',
    caption: 'Private Swimming Pool & Illuminated Gazebo',
  },
  {
    id: 'living',
    label: 'Living Hall',
    src: '/assets/aistudio/IMG_9441_07063336.PNG',
    alt: 'Spacious living room with wrap-around lounge sofa and French doors',
    caption: 'Spacious Living Room Opening to Greenery',
  },
  {
    id: 'view',
    label: 'Hill View',
    src: '/assets/aistudio/IMG_9447_57ced7ec.PNG',
    alt: 'Private balcony seating overlooking misty hills and greenery',
    caption: 'Open Balcony & Scenic Hill Views',
  },
];

const HERO_METRICS = [
  {value: '3 · 5 · 6', label: 'Luxurious AC Bedrooms'},
  {value: '1 & 2', label: 'Spacious Living Rooms'},
  {value: 'Private Pool', label: 'With Covered Gazebo'},
  {value: '24 / 7', label: 'Caretaker & Generator Backup'},
];

export function HeroSection() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const currentSlide = HERO_SLIDES[activeSlideIndex];

  return (
    <section id="top" className="pt-8 pb-16 sm:pt-12 sm:pb-20 border-b border-[#E5E4DF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Brand Crest & Editorial Headline */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <div>
              {/* Delight Stays WhatsApp Crest kept prominently in Home */}
              <div className="flex items-center gap-4 pb-6 mb-6 border-b border-[#E5E4DF]">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-[#E5E4DF] bg-white shrink-0">
                  <ResilientImage
                    src={CONTACT_INFO.logoSrc}
                    alt="Delight Stays — Stay luxurious villas & resorts official logo"
                    className="w-full h-full object-contain p-1"
                    loading="eager"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium tracking-wide text-[#B68D40]">
                    Presented by {CONTACT_INFO.parentBrand}
                  </p>
                  <p className="font-display text-2xl font-semibold text-[#141A17] leading-tight">
                    {CONTACT_INFO.brandName}
                  </p>
                  <p className="text-xs text-[#59645D] mt-0.5">{CONTACT_INFO.tagline}</p>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#59645D] mb-3">
                Private Hill-View Estate · Flexible 3, 5 &amp; 6 BHK Configurations
              </p>

              <h1 className="font-display text-[clamp(2.45rem,4.2vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#141A17] [text-wrap:balance] max-w-xl">
                A Serene Private Pool Sanctuary for Unhurried Stays
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#4A554E] max-w-[54ch]">
                Gather your family and friends in spacious air-conditioned suites with attached
                marble bathrooms, dual living halls, an indoor game zone, and a tranquil poolside
                gazebo—all looked after by our 24/7 caretaker.
              </p>
            </div>
          </div>

          {/* Right Column: Matched-Height Architectural Media Frame */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="relative flex-1 min-h-[380px] sm:min-h-[460px] lg:min-h-0 rounded-2xl overflow-hidden border border-[#E5E4DF] bg-[#F5F6F4]">
              <ResilientImage
                src={currentSlide.src}
                alt={currentSlide.alt}
                loading="eager"
                className={`w-full h-full object-cover transition-opacity duration-200 ${
                  currentSlide.id === 'poster' ? 'object-top' : 'object-center'
                }`}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-6 pt-16 pb-5">
                <p className="text-sm font-medium text-white">{currentSlide.caption}</p>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Highlight property views"
              className="grid grid-cols-4 gap-2"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSlideIndex(index)}
                    className={`px-3 py-2.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A2E] ${
                      isActive
                        ? 'bg-[#163A2E] text-white border-[#163A2E]'
                        : 'bg-[#F5F6F4] text-[#4A554E] border-[#E5E4DF] hover:text-[#141A17] hover:bg-[#ECEEE9]'
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Highlights Strip */}
        <div className="mt-12 pt-8 border-t border-[#E5E4DF] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label}>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#141A17] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-[#59645D]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
