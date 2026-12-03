import { useMemo, useState } from 'react';
import { Clock, Crosshair, ExternalLink, Layers, MapPin, Navigation } from 'lucide-react';
import {
  OFFICE_DIRECTIONS_URL,
  OFFICE_SHARE_MAP_URL,
  STUDIO_ADDRESS,
  STUDIO_CID,
  STUDIO_PLACE_ID,
} from '../data/projects';
import { BlockReveal } from './ScrollReveal';

type MapMode = 'roadmap' | 'satellite';

export function OfficeLocationMap() {
  const apiKey = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '').trim();
  const [mapMode, setMapMode] = useState<MapMode>('roadmap');
  const [reloadNonce, setReloadNonce] = useState(0);

  const embedSrc = useMemo(() => {
    if (apiKey) {
      const params = new URLSearchParams({
        key: apiKey,
        q: `place_id:${STUDIO_PLACE_ID}`,
        zoom: '18',
        maptype: mapMode,
        language: 'en',
        region: 'IN',
      });
      return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
    }

    const fallbackParams = new URLSearchParams({
      cid: STUDIO_CID,
      hl: 'en',
      z: '18',
      t: mapMode === 'satellite' ? 'k' : 'm',
      output: 'embed',
    });
    return `https://www.google.com/maps?${fallbackParams.toString()}`;
  }, [apiKey, mapMode]);

  const handleResetView = () => {
    setReloadNonce((prev) => prev + 1);
  };

  return (
    <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
      {/* Studio Info & Directions Column */}
      <BlockReveal delay={0.05} className="lg:col-span-4 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <p className="text-sm font-medium text-[#0097A7]">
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

        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Map layer view"
              className="inline-flex rounded-lg border border-slate-200 bg-[#F8FAFC] p-0.5"
            >
              <button
                type="button"
                onClick={() => setMapMode('roadmap')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  mapMode === 'roadmap'
                    ? 'bg-[#0B2559] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setMapMode('satellite')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  mapMode === 'satellite'
                    ? 'bg-[#0B2559] text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>Satellite</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetView}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0B2559] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <Crosshair className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Recenter Pin</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={OFFICE_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2559] hover:bg-[#091d47] rounded-lg transition-colors duration-150"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>

            <a
              href={OFFICE_SHARE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#0B2559] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors duration-150"
            >
              <span>View Listing</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>
      </BlockReveal>

      {/* Interactive Google Maps Embed Canvas */}
      <BlockReveal delay={0.14} className="lg:col-span-8">
        <div className="relative w-full h-[380px] sm:h-[440px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          <iframe
            key={`${mapMode}-${reloadNonce}`}
            title="Element Builders Office Location Map — Kakkanad, Kochi"
            src={embedSrc}
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </BlockReveal>
    </div>
  );
}
