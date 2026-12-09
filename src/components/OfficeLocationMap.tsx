import { useMemo, useState } from 'react';
import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react';
import {
  OFFICE_DIRECTIONS_URL,
  STUDIO_ADDRESS,
  STUDIO_PLACE_ID,
} from '../data/projects';

const STUDIO_EMBED_QUERY =
  'Element Builders, Oppo Airmen Selection Center, Elohim Manor, Vayu Sena Rd, Kakkanad, Kochi, Kerala 682030';

export function OfficeLocationMap() {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
  const [frameLoaded, setFrameLoaded] = useState(false);

  const embedSrc = useMemo(() => {
    if (apiKey) {
      const params = new URLSearchParams({
        key: apiKey,
        q: `place_id:${STUDIO_PLACE_ID}`,
        zoom: '18',
        language: 'en',
        region: 'IN',
      });
      return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
    }

    const fallbackParams = new URLSearchParams({
      q: STUDIO_EMBED_QUERY,
      hl: 'en',
      z: '18',
      output: 'embed',
    });
    return `https://www.google.com/maps?${fallbackParams.toString()}`;
  }, [apiKey]);

  return (
    <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
      {/* Studio Info & Single Primary Action */}
      <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#007582]">
            Visit Our Kochi Studio
          </p>
          <h3
            className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Element Builders Office — Kakkanad, Kochi.
          </h3>

          <div className="space-y-3 pt-2 text-sm text-slate-600">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#0B2559] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-semibold text-slate-900">Element Builders</p>
                <p className="mt-0.5 leading-relaxed">{STUDIO_ADDRESS}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#0B2559] mt-0.5 shrink-0" aria-hidden="true" />
              <p className="leading-relaxed">Monday – Saturday, 9:30 AM – 6:00 PM</p>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <a
            href={OFFICE_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2559] hover:bg-[#091d47] rounded-lg transition-colors duration-150 whitespace-nowrap"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Simple Google Maps Embed */}
      <div className="lg:col-span-8">
        <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          {!frameLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-500 text-sm bg-[#F8FAFC] pointer-events-none"
            >
              <div className="w-5 h-5 border-2 border-[#0B2559] border-t-transparent rounded-full animate-spin" />
              <span>Loading Element Builders map...</span>
            </div>
          )}
          <iframe
            title="Element Builders Office Location Map — Kakkanad, Kochi"
            src={embedSrc}
            onLoad={() => setFrameLoaded(true)}
            className="relative z-[1] block w-full h-full border-0"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </div>
  );
}
