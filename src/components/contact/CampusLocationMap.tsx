'use client';

import { useState } from 'react';
import { ExternalLink, Navigation } from 'lucide-react';

interface CampusLocationMapProps {
  address: string;
  campusName: string;
  mapEmbedUrl?: string;
}

const HUBLI_OSM_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=75.1180%2C15.3575%2C75.1340%2C15.3685&layer=mapnik&marker=15.3632%2C75.1260';

const GOOGLE_MAPS_DIRECTIONS =
  'https://www.google.com/maps/search/?api=1&query=Suvidha+Plaza+Bailappanavar+Nagar+Behind+KIMS+Hubli+580029';

export function CampusLocationMap({
  address,
  campusName,
  mapEmbedUrl,
}: CampusLocationMapProps) {
  const [mapFailed, setMapFailed] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);

  // Use OpenStreetMap embed when Google's legacy `output=embed` URL is passed,
  // since legacy Google Maps search embeds render blank in strict-referrer browsers.
  const isLegacyGoogleSearchEmbed =
    !mapEmbedUrl ||
    (mapEmbedUrl.includes('google.com/maps') && mapEmbedUrl.includes('output=embed'));
  const iframeSrc = isLegacyGoogleSearchEmbed ? HUBLI_OSM_EMBED : mapEmbedUrl;

  return (
    <div id="campus-map" className="mt-6 overflow-hidden border border-jain-border bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-jain-border px-4 py-3">
        <p className="text-base font-bold text-jain-navy">Campus Location Map, Hubli</p>
        <a
          href={GOOGLE_MAPS_DIRECTIONS}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 text-sm font-bold text-jain-royal hover:underline"
        >
          <span>Open in Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="relative aspect-[16/10] w-full bg-jain-ice">
        {/* Styled fallback while the iframe is loading or blocked; inert keeps its link out of the tab order once covered */}
        <div
          inert={mapLoaded && !mapFailed}
          className="absolute inset-0 flex flex-col items-center justify-center bg-jain-ice p-6 text-center"
        >
          <p className="text-base font-bold text-jain-navy">{campusName}</p>
          <p className="mt-1 max-w-sm text-sm leading-relaxed text-jain-muted">{address}</p>
          <a
            href={GOOGLE_MAPS_DIRECTIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="jgi-button mt-4 !py-2 !text-xs"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get Directions on Google Maps</span>
          </a>
        </div>

        {!mapFailed && (
          <iframe
            src={iframeSrc}
            title="JAIN College Hubli Campus Map"
            loading="eager"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setMapLoaded(true)}
            onError={() => setMapFailed(true)}
            className={`relative z-10 h-full w-full border-0 transition-opacity duration-300 ${
              mapLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>

      <p className="border-t border-jain-border px-4 py-3 text-sm text-jain-muted">
        Behind KIMS Hospital, Bailappanavar Nagar
      </p>
    </div>
  );
}
