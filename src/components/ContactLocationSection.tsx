import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONTACT_INFO,
  type VillaConfiguration,
} from '../data/villaData';

interface ContactLocationSectionProps {
  preferredConfig: VillaConfiguration['id'];
}

export function ContactLocationSection({
  preferredConfig,
}: ContactLocationSectionProps) {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [villaConfig, setVillaConfig] =
    useState<VillaConfiguration['id']>(preferredConfig);
  const [checkInDate, setCheckInDate] = useState('');
  const [guestCount, setGuestCount] = useState('8');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    setVillaConfig(preferredConfig);
  }, [preferredConfig]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = guestName.trim();
    const cleanedPhone = guestPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    const configLabel =
      villaConfig === '3bhk'
        ? '3 Bedroom Villa'
        : villaConfig === '5bhk'
          ? '5 Bedroom Villa'
          : '6 Bedroom Villa';

    const messageLines = [
      `Hello Delight Stays! I would like to book *The Misty Villas*.`,
      `• Name: ${trimmedName}`,
      `• Phone: ${guestPhone.trim()}`,
      `• Configuration: ${configLabel}`,
      checkInDate ? `• Preferred Check-in: ${checkInDate}` : null,
      `• Estimated Guests: ${guestCount}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(messageLines.join('\n'));
    setSubmittedUrl(url);
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Call, WhatsApp & Google Maps Location */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#B68D40] mb-2">
              Reservations &amp; Directions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141A17] [text-wrap:balance]">
              Reach Delight Stays Directly
            </h2>
            <p className="mt-3 text-base text-[#4A554E] leading-relaxed">
              Speak directly with our hospitality team for availability, custom group tariffs, or
              directions to The Misty Villas.
            </p>

            <div className="mt-8 space-y-4">
              {/* Click-to-Call Card */}
              <a
                href={CONTACT_INFO.telHref}
                className="flex items-center justify-between gap-4 p-5 rounded-2xl border border-[#E5E4DF] bg-[#F5F6F4] hover:border-[#163A2E] transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-[#163A2E] text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#59645D]">Direct Call</p>
                    <p className="text-base font-semibold text-[#141A17]">
                      Speak with Our Caretaker Desk
                    </p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#163A2E] group-hover:underline whitespace-nowrap shrink-0">
                  Tap to Dial
                </span>
              </a>

              {/* Click-to-WhatsApp Card */}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-5 rounded-2xl border border-[#E5E4DF] bg-[#F5F6F4] hover:border-[#163A2E] transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-[#1F7A4C] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#59645D]">WhatsApp Concierge</p>
                    <p className="text-base font-semibold text-[#141A17]">
                      Instant Booking &amp; Availability Chat
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#163A2E] group-hover:underline whitespace-nowrap shrink-0">
                  Open Chat
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>

              {/* Google Maps Location Card */}
              <a
                href={CONTACT_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-5 rounded-2xl border border-[#E5E4DF] bg-[#F5F6F4] hover:border-[#163A2E] transition-colors group"
              >
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-[#B68D40] text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-[#59645D]">Villa Location</p>
                    <p className="text-base font-semibold text-[#141A17]">
                      The Misty Villas · Google Maps
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#163A2E] group-hover:underline whitespace-nowrap shrink-0">
                  Navigate
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Customised WhatsApp Inquiry Builder */}
          <div className="lg:col-span-7 bg-[#F5F6F4] border border-[#E5E4DF] rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141A17]">
              Customise Your Stay Inquiry
            </h3>
            <p className="mt-1.5 text-sm text-[#4A554E]">
              Select your preferred bedroom count and dates to send a ready-to-confirm WhatsApp
              request directly to our caretaker desk.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs font-semibold text-[#141A17] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-4 py-3 text-sm bg-white border border-[#DCDCD5] rounded-lg text-[#141A17] placeholder:text-[#86908A] focus:outline-none focus:border-[#163A2E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guest-phone"
                    className="block text-xs font-semibold text-[#141A17] mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-4 py-3 text-sm bg-white border border-[#DCDCD5] rounded-lg text-[#141A17] placeholder:text-[#86908A] tabular-nums focus:outline-none focus:border-[#163A2E]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#141A17] mb-2">
                  Villa Bedroom Configuration
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      {id: '3bhk', label: '3 Bedrooms'},
                      {id: '5bhk', label: '5 Bedrooms'},
                      {id: '6bhk', label: '6 Bedrooms'},
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVillaConfig(opt.id)}
                      className={`py-2.5 px-3 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap ${
                        villaConfig === opt.id
                          ? 'bg-[#163A2E] text-white border-[#163A2E]'
                          : 'bg-white text-[#4A554E] border-[#DCDCD5] hover:border-[#163A2E]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="checkin-date"
                    className="block text-xs font-semibold text-[#141A17] mb-1.5"
                  >
                    Preferred Check-in Date
                  </label>
                  <input
                    id="checkin-date"
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#DCDCD5] rounded-lg text-[#141A17] tabular-nums focus:outline-none focus:border-[#163A2E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guest-count"
                    className="block text-xs font-semibold text-[#141A17] mb-1.5"
                  >
                    Total Guests
                  </label>
                  <input
                    id="guest-count"
                    type="number"
                    min="1"
                    max="30"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#DCDCD5] rounded-lg text-[#141A17] tabular-nums focus:outline-none focus:border-[#163A2E]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="stay-notes"
                  className="block text-xs font-semibold text-[#141A17] mb-1.5"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="stay-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Celebration setup, number of nights, meal preferences..."
                  className="w-full px-4 py-3 text-sm bg-white border border-[#DCDCD5] rounded-lg text-[#141A17] placeholder:text-[#86908A] focus:outline-none focus:border-[#163A2E]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-sm font-medium text-[#991B1B]">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#163A2E] hover:bg-[#102B22] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Prepare WhatsApp Inquiry
                </button>

                <a
                  href={CONTACT_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#141A17] bg-white hover:bg-[#EAECE8] border border-[#DCDCD5] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4 text-[#163A2E]" aria-hidden="true" />
                  Or Call Directly
                </a>
              </div>
            </form>

            {submittedUrl && (
              <div className="mt-6 p-5 rounded-xl bg-white border border-[#163A2E]/30">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#163A2E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#141A17]">
                      Your stay inquiry is ready for WhatsApp
                    </p>
                    <p className="mt-1 text-xs text-[#59645D]">
                      Click below to launch WhatsApp directly with your pre-filled stay details.
                    </p>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1F7A4C] hover:bg-[#18623D] rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Send on WhatsApp Now
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
