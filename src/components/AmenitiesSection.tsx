import {Check} from 'lucide-react';
import {ALL_SIXTEEN_AMENITIES, AMENITY_CATEGORIES} from '../data/villaData';
import {ResilientImage} from './ResilientImage';

export function AmenitiesSection() {
  return (
    <section id="amenities" className="py-16 sm:py-20 bg-white border-b border-[#E5E4DF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-wide text-[#B68D40] mb-2">
            Luxury Villa Amenities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A17] [text-wrap:balance]">
            Everything Prepared for Comfort, Leisure &amp; Peace of Mind
          </h2>
          <p className="mt-3 text-base text-[#4A554E] leading-relaxed">
            Every corner of The Misty Villas is equipped for unhurried group living—from private
            poolside evenings and hill-facing decks to an indoor recreation lounge.
          </p>
        </div>

        {/* Asymmetric Editorial Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {AMENITY_CATEGORIES.map((category) => (
            <article
              key={category.number}
              className="flex flex-col bg-[#F5F6F4] border border-[#E5E4DF] rounded-2xl overflow-hidden"
            >
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5E4DF] bg-[#EAECE8]">
                <ResilientImage
                  src={category.image}
                  alt={category.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#141A17]">
                    {category.number} {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#4A554E]">
                    {category.description}
                  </p>
                </div>

                <ul className="mt-6 pt-5 border-t border-[#E5E4DF] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium text-[#141A17]"
                    >
                      <Check
                        className="w-4 h-4 text-[#163A2E] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Complete 16-Amenity Index */}
        <div className="mt-14 pt-10 border-t border-[#E5E4DF]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <h3 className="font-display text-2xl font-semibold text-[#141A17]">
              Complete Villa Checklist
            </h3>
            <p className="text-xs font-medium text-[#59645D] tabular-nums">
              16 Included Facilities &amp; Services
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3">
            {ALL_SIXTEEN_AMENITIES.map((amenity, idx) => (
              <div
                key={amenity}
                className="flex items-center gap-3 py-2.5 border-b border-[#EFECE6]"
              >
                <span className="text-xs font-medium text-[#B68D40] tabular-nums w-5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-[#141A17]">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
