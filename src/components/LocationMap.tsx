import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Plus, Minus, LocateFixed } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingData';

export function LocationMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const { lat, lng } = COMPANY_INFO.coordinates;

    const map = L.map(el, {
      center: [lat, lng],
      zoom: 16,
      zoomControl: false,
      scrollWheelZoom: false,
    });
    mapRef.current = map;

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      subdomains: 'abcd',
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap &copy; CARTO',
    }).addTo(map);

    const pinIcon = L.divIcon({
      className: 'godavari-map-pin',
      iconSize: [36, 44],
      iconAnchor: [18, 42],
      popupAnchor: [0, -38],
      html: `
        <div style="position:relative;display:flex;align-items:center;">
          <div style="position:relative;width:36px;height:44px;filter:drop-shadow(0 4px 8px rgba(15,23,42,0.28));">
            <svg viewBox="0 0 36 44" width="36" height="44" fill="none">
              <path d="M18 2C9.16 2 2 9.16 2 18c0 11.2 16 24 16 24s16-12.8 16-24C34 9.16 26.84 2 18 2Z" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
              <circle cx="18" cy="17" r="6" fill="#FFFFFF"/>
            </svg>
          </div>
          <div style="margin-left:6px;background:rgba(255,255,255,0.96);color:#0F172A;padding:4px 9px;border-radius:8px;border:1px solid #E7E2D8;box-shadow:0 3px 10px rgba(15,23,42,0.14);font-family:system-ui,sans-serif;font-size:11px;font-weight:700;white-space:nowrap;line-height:1.2;">
            Godavari Roofing
            <span style="display:block;font-size:9px;font-weight:600;color:#C85D09;">NH-16 • Ravulapalem</span>
          </div>
        </div>
      `,
    });

    const marker = L.marker([lat, lng], { icon: pinIcon }).addTo(map);
    marker.bindPopup(`
      <div style="font-family:system-ui,sans-serif;min-width:190px;padding:2px;">
        <div style="font-weight:700;font-size:13px;color:#0F172A;margin-bottom:3px;">
          Godavari Roofing Industries
        </div>
        <div style="font-size:11px;color:#475569;line-height:1.4;margin-bottom:8px;">
          270-1, NH-16, Opp. HP Petrol Pump, Ravulapalem, AP 533238
        </div>
        <a
          href="${COMPANY_INFO.mapDirectionsUrl}"
          target="_blank"
          rel="noopener noreferrer"
          style="display:inline-block;background:#E87A14;color:#FFFFFF;font-size:11px;font-weight:700;padding:5px 10px;border-radius:6px;text-decoration:none;"
        >
          Open in Google Maps ↗
        </a>
      </div>
    `);

    const observer = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, []);

  const handleRecenter = () => {
    const { lat, lng } = COMPANY_INFO.coordinates;
    mapRef.current?.setView([lat, lng], 16, { animate: true });
  };

  return (
    <div className="isolate flex flex-col rounded-3xl overflow-hidden border border-stone-200 bg-white shadow-sm lg:flex-1">
      {/* Top Location Header & Direct Google Maps Button */}
      <div className="px-4 py-3 bg-[#FAF7F2] border-b border-stone-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 min-w-0">
          <MapPin className="w-3.5 h-3.5 text-[#D96B12] shrink-0" />
          <span className="font-mono text-[11px] text-slate-700 font-medium truncate">
            NH-16, Opp. HP Petrol Pump, Ravulapalem
          </span>
        </div>
        <a
          href={COMPANY_INFO.mapDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E87A14] hover:bg-[#D96B12] text-white text-xs font-bold transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" />
          Open Google Maps
        </a>
      </div>

      {/* Native Full-Bleed Map Viewport */}
      <div className="relative w-full h-[260px] sm:h-[300px] lg:h-auto lg:flex-1 lg:min-h-[260px] bg-[#FAF7F2]">
        <div ref={containerRef} className="w-full h-full" />

        {/* Clean Zoom & Recenter Controls */}
        <div className="absolute top-3 right-3 z-[500] flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn()}
            aria-label="Zoom in map"
            className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white border border-stone-300 shadow-sm flex items-center justify-center text-slate-800 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut()}
            aria-label="Zoom out map"
            className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white border border-stone-300 shadow-sm flex items-center justify-center text-slate-800 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRecenter}
            aria-label="Recenter on Godavari Roofing Industries"
            title="Recenter on Factory"
            className="w-8 h-8 rounded-lg bg-white/95 hover:bg-white border border-stone-300 shadow-sm flex items-center justify-center text-[#D96B12] transition-colors"
          >
            <LocateFixed className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
