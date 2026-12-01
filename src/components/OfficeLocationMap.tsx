import { useCallback, useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Clock, Crosshair, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { OFFICE_SHARE_MAP_URL } from '../data/projects';
import { BlockReveal } from './ScrollReveal';

const MAPS_ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const STUDIO_PLACE_ID = 'ChIJM_vOzgcNCDsRlJ5g2sQibUM';

const PLACE_FIELDS = [
  'id',
  'displayName',
  'formattedAddress',
  'location',
  'googleMapsURI',
  'regularOpeningHours',
] as const;

const STUDIO_FALLBACK_QUERIES = [
  '1C, CVC, Element Builders, Oppo Airmen Selection Center, Elohim Manor, Vayu Sena Rd, Thrikkakara, Vazhakkala, Kakkanad, Kochi, Keralam 682030',
  'Element Builders, Oppo Airmen Selection Center, Elohim Manor, Vayu Sena Rd, Kakkanad, Kochi, Kerala 682030',
];

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface ResolvedOfficeData {
  id: string;
  name: string;
  address: string;
  position: LatLngLiteral;
  mapsUri: string;
  weekdayDescriptions?: string[];
}

function isQuotaError(error: unknown): boolean {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : JSON.stringify(error ?? '');
  const upper = message.toUpperCase();
  return (
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('OVER_QUERY_LIMIT') ||
    upper.includes('QUOTA') ||
    upper.includes('429')
  );
}

function sanitizeStudioName(displayName?: string | null): string {
  const trimmed = displayName?.trim() ?? '';
  if (!trimmed || trimmed.toLowerCase().includes('construction')) {
    return 'Element Builders';
  }
  return trimmed;
}

function OfficeViewportController({
  position,
  recenterNonce,
}: {
  position: LatLngLiteral;
  recenterNonce: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (!map || recenterNonce === 0) return;
    map.panTo(position);
    map.setZoom(18);
  }, [map, position, recenterNonce]);

  return null;
}

function OfficeLocationMapInner() {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();

  const [office, setOffice] = useState<ResolvedOfficeData | null>(null);
  const [loadingPlace, setLoadingPlace] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [recenterNonce, setRecenterNonce] = useState(0);

  useEffect(() => {
    if (apiStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [apiStatus]);

  useEffect(() => {
    if (!placesLib) return;

    let cancelled = false;

    const applyResolvedPlace = (place: {
      id?: string;
      displayName?: string | null;
      formattedAddress?: string | null;
      location?: { lat(): number; lng(): number } | null;
      regularOpeningHours?: { weekdayDescriptions?: string[] } | null;
    }): boolean => {
      if (!place.location) return false;
      if (cancelled) return true;

      setOffice({
        id: place.id || STUDIO_PLACE_ID,
        name: sanitizeStudioName(place.displayName),
        address: place.formattedAddress ?? '',
        position: {
          lat: place.location.lat(),
          lng: place.location.lng(),
        },
        mapsUri: OFFICE_SHARE_MAP_URL,
        weekdayDescriptions: place.regularOpeningHours?.weekdayDescriptions,
      });
      setLoadingPlace(false);
      return true;
    };

    const resolveOfficeLocation = async () => {
      setLoadingPlace(true);
      setLookupError(null);

      try {
        try {
          const exactPlace = new placesLib.Place({
            id: STUDIO_PLACE_ID,
            requestedLanguage: 'en',
            requestedRegion: 'IN',
          });
          const { place: fetched } = await exactPlace.fetchFields({
            fields: [...PLACE_FIELDS],
            internalUsageAttributionIds: [MAPS_ATTRIBUTION_ID],
          });

          if (applyResolvedPlace(fetched)) {
            return;
          }
        } catch (placeErr) {
          if (isQuotaError(placeErr)) {
            throw placeErr;
          }
        }

        for (const textQuery of STUDIO_FALLBACK_QUERIES) {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: [...PLACE_FIELDS],
            maxResultCount: 1,
            language: 'en',
            region: 'IN',
            internalUsageAttributionIds: [MAPS_ATTRIBUTION_ID],
          });

          const match = response?.places?.[0];
          if (match && applyResolvedPlace(match)) {
            return;
          }
        }

        if (!cancelled) {
          setLookupError('Studio pin details could not be loaded on the interactive map.');
          setLoadingPlace(false);
        }
      } catch (err) {
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setLookupError('Interactive map location is currently unavailable.');
          setLoadingPlace(false);
        }
      }
    };

    void resolveOfficeLocation();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleRecenter = useCallback(() => {
    setRecenterNonce((n) => n + 1);
    setInfoOpen(true);
  }, []);

  const hasApiFailure =
    apiStatus === APILoadingStatus.FAILED || apiStatus === APILoadingStatus.AUTH_FAILURE;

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

          {office ? (
            <div className="space-y-3 pt-2 text-sm text-slate-600">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0B2559] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-slate-900">
                    {office.name}
                  </p>
                  {office.address && (
                    <p className="mt-0.5 leading-relaxed">{office.address}</p>
                  )}
                </div>
              </div>

              {office.weekdayDescriptions && office.weekdayDescriptions.length > 0 ? (
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0B2559] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="leading-relaxed">{office.weekdayDescriptions[0]}</p>
                </div>
              ) : (
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#0B2559] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="leading-relaxed">Monday – Saturday, 9:30 AM – 6:00 PM</p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-slate-600 leading-relaxed">
              Review architectural floor plans, structural material samples, and milestone schedules at the Element Builders Office on Vayu Sena Road, Kakkanad.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={OFFICE_SHARE_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2559] hover:bg-[#091d47] rounded-lg transition-colors duration-150"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
          </a>

          {office && !hasApiFailure && (
            <button
              type="button"
              onClick={handleRecenter}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0B2559] bg-[#F8FAFC] hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
            >
              <Crosshair className="w-4 h-4" aria-hidden="true" />
              <span>Center Pin</span>
            </button>
          )}
        </div>
      </BlockReveal>

      {/* Interactive Google Map Canvas */}
      <BlockReveal delay={0.14} className="lg:col-span-8">
        <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          {hasApiFailure || lookupError ? (
            <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[#F8FAFC]">
              <MapPin className="w-8 h-8 text-[#0B2559] mb-3" aria-hidden="true" />
              <p className="font-display text-lg font-bold text-slate-900">
                Element Builders Office — Kakkanad, Kochi
              </p>
              <p className="mt-1.5 text-sm text-slate-600 max-w-md">
                {lookupError ?? 'Unable to load the interactive map view right now.'} Open our office location directly in Google Maps for turn-by-turn navigation.
              </p>
              <a
                href={OFFICE_SHARE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B2559] hover:bg-[#091d47] rounded-lg transition-colors"
              >
                <span>Open Office Location</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          ) : loadingPlace || !office ? (
            <div className="h-full w-full flex flex-col items-center justify-center bg-[#F8FAFC] text-slate-500 text-sm gap-2">
              <div className="w-6 h-6 border-2 border-[#0B2559] border-t-transparent rounded-full animate-spin" />
              <span>Loading studio location map...</span>
            </div>
          ) : (
            <GoogleMap
              key={office.id}
              style={{ width: '100%', height: '100%' }}
              defaultCenter={office.position}
              defaultZoom={18}
              mapId="DEMO_MAP_ID"
              gestureHandling="cooperative"
              mapTypeControl
              streetViewControl={false}
              fullscreenControl
              internalUsageAttributionIds={[MAPS_ATTRIBUTION_ID]}
            >
              <OfficeViewportController
                position={office.position}
                recenterNonce={recenterNonce}
              />

              <AdvancedMarker
                ref={markerRef}
                position={office.position}
                title={office.name}
                onClick={() => setInfoOpen(true)}
              >
                <Pin
                  background="#0B2559"
                  borderColor="#091d47"
                  glyphColor="#22D3EE"
                  scale={1.15}
                />
              </AdvancedMarker>

              {infoOpen && marker && (
                <InfoWindow
                  anchor={marker}
                  pixelOffset={[0, -4]}
                  onCloseClick={() => setInfoOpen(false)}
                >
                  <div className="p-1 max-w-[240px] text-slate-900">
                    <p className="font-display text-sm font-bold text-[#0B2559]">
                      {office.name}
                    </p>
                    {office.address && (
                      <p className="mt-1 text-xs text-slate-600 leading-snug">
                        {office.address}
                      </p>
                    )}
                    <a
                      href={OFFICE_SHARE_MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0097A7] hover:underline"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          )}
        </div>
      </BlockReveal>
    </div>
  );
}

export function OfficeLocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

  if (!apiKey) {
    return (
      <BlockReveal className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-sm font-medium text-[#0097A7]">Visit Our Kochi Studio</p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Meet the engineering desk in Kakkanad.
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            Open our office pin directly in Google Maps for turn-by-turn directions to the Element Builders studio.
          </p>
        </div>
        <div className="lg:col-span-7 flex lg:justify-end">
          <a
            href={OFFICE_SHARE_MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B2559] hover:bg-[#091d47] rounded-lg transition-colors"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Open Studio Location in Google Maps</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </BlockReveal>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places', 'marker']}
      language="en"
      region="IN"
    >
      <OfficeLocationMapInner />
    </APIProvider>
  );
}
