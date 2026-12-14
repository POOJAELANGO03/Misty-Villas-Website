import {useState} from 'react';
import {Check, MessageCircle} from 'lucide-react';
import {
  buildWhatsAppUrl,
  VILLA_CONFIGURATIONS,
  type VillaConfiguration,
} from '../data/villaData';
import {ResilientImage} from './ResilientImage';

interface ConfigurationsSectionProps {
  onSelectConfigForInquiry: (configId: VillaConfiguration['id']) => void;
}

export function ConfigurationsSection({
  onSelectConfigForInquiry,
}: ConfigurationsSectionProps) {
  const [selectedId, setSelectedId] = useState<VillaConfiguration['id']>('5bhk');
  const activeConfig =
    VILLA_CONFIGURATIONS.find((cfg) => cfg.id === selectedId) ?? VILLA_CONFIGURATIONS[0];

  return (
    <section id="residences" className="py-16 sm:py-20 bg-[#F5F6F4] border-b border-[#E5E4DF]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#B68D40] mb-2">
              Flexible Villa Configurations
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A17] [text-wrap:balance]">
              Reserve 3, 5, or 6 Bedrooms Exclusively
            </h2>
          </div>

          {/* Segmented Filter Control */}
          <div
            role="tablist"
            aria-label="Select villa bedroom configuration"
            className="inline-flex items-center gap-1 p-1 bg-white border border-[#E5E4DF] rounded-xl self-start md:self-auto"
          >
            {VILLA_CONFIGURATIONS.map((config) => {
              const active = config.id === selectedId;
              return (
                <button
                  key={config.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedId(config.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163A2E] ${
                    active
                      ? 'bg-[#163A2E] text-white'
                      : 'text-[#4A554E] hover:text-[#141A17] hover:bg-[#F5F6F4]'
                  }`}
                >
                  {config.id === '3bhk'
                    ? '3 Bedrooms'
                    : config.id === '5bhk'
                      ? '5 Bedrooms'
                      : '6 Bedrooms'}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Configuration Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white border border-[#E5E4DF] rounded-2xl p-6 sm:p-8 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="aspect-[3/4] rounded-xl overflow-hidden border border-[#E5E4DF] bg-[#F5F6F4]">
              <ResilientImage
                src={activeConfig.image}
                alt={`${activeConfig.title} primary suite`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] rounded-xl overflow-hidden border border-[#E5E4DF] bg-[#F5F6F4]">
              <ResilientImage
                src={activeConfig.secondaryImage}
                alt={`${activeConfig.title} lounge and outdoor view`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#59645D] mb-3">
                <span>{activeConfig.bedrooms}</span>
                <span aria-hidden="true">·</span>
                <span>{activeConfig.livingRooms}</span>
              </div>

              <h3 className="font-display text-3xl font-semibold text-[#141A17]">
                {activeConfig.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A554E]">
                {activeConfig.summary}
              </p>

              <p className="mt-4 text-xs font-medium text-[#B68D40]">
                Best suited for: {activeConfig.idealFor}
              </p>

              <ul className="mt-6 space-y-3 pt-5 border-t border-[#E5E4DF]">
                {activeConfig.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#141A17]">
                    <Check
                      className="w-4 h-4 text-[#163A2E] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5E4DF] flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  `Hello Delight Stays, I am interested in booking the ${activeConfig.title} at The Misty Villas.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#163A2E] hover:bg-[#102B22] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp for {activeConfig.id.toUpperCase()}
              </a>
              <button
                type="button"
                onClick={() => onSelectConfigForInquiry(activeConfig.id)}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#141A17] bg-[#F5F6F4] hover:bg-[#EAECE8] border border-[#DFDFD9] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Plan Dates
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
