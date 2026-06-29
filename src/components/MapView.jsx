import { useEffect, useRef, useState } from 'react';
import { tripData } from '../data/tripData';

const typeColors = {
  historic: '#E8B84B',
  beach: '#3B82F6',
  food: '#22C55E',
  museum: '#8B5CF6',
  transit: '#9CA3AF',
  family: '#F43F5E',
};

const typeLabels = {
  historic: 'Historic',
  beach: 'Beach',
  food: 'Food',
  museum: 'Museum',
  transit: 'Transit',
  family: 'Family',
};

function createMarkerIcon(color, L) {
  return L.divIcon({
    html: `
      <div style="
        width: 28px; height: 28px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        position: relative;
      ">
        <div style="
          position: absolute;
          inset: 0;
          border-radius: 50% 50% 50% 0;
          background: ${color};
          opacity: 0.3;
          animation: pulse 2s ease-out infinite;
          transform: scale(1);
        "></div>
      </div>
    `,
    className: '',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -30],
  });
}

function createHotelIcon(L) {
  return L.divIcon({
    html: `
      <div style="
        width: 26px; height: 26px;
        background: #2C5F5D;
        border: 3px solid white;
        border-radius: 6px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        color: white;
        font-weight: bold;
      ">H</div>
    `,
    className: '',
    iconSize: [26, 26],
    iconAnchor: [13, 13],
    popupAnchor: [0, -16],
  });
}

export default function MapView() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [markersRef] = useState({ stops: [], hotels: [] });

  useEffect(() => {
    if (mapInstanceRef.current) return;

    import('leaflet').then((L) => {
      const map = L.map(mapRef.current, {
        center: [32.5, -80.5],
        zoom: 6,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
      }).addTo(map);

      // Build route line from overnight stops
      const overnightCoords = tripData.days
        .filter((d) => d.hotel)
        .map((d) => [d.hotel.lat, d.hotel.lng]);

      L.polyline(overnightCoords, {
        color: '#C75B39',
        weight: 3,
        opacity: 0.7,
        dashArray: '8, 10',
      }).addTo(map);

      // Add stop markers
      tripData.days.forEach((day) => {
        const dateStr = new Date(day.date + 'T12:00:00').toLocaleDateString('en-US', {
          weekday: 'short', month: 'short', day: 'numeric',
        });

        day.stops.forEach((stop) => {
          const color = typeColors[stop.type] || '#9CA3AF';
          const icon = createMarkerIcon(color, L);
          const marker = L.marker([stop.lat, stop.lng], { icon })
            .bindPopup(`
              <div style="font-family: 'DM Sans', sans-serif; min-width: 180px;">
                <div style="font-size: 10px; color: #9CA3AF; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.05em;">
                  ${day.label} · ${dateStr}
                </div>
                <div style="font-family: 'Playfair Display', serif; font-size: 15px; font-weight: 600; color: #1A1A1A; margin-bottom: 6px; line-height: 1.3;">
                  ${stop.name}
                </div>
                <div style="font-size: 11px; color: #5A5A5A; line-height: 1.5; margin-bottom: 6px;">
                  ${stop.description.length > 120 ? stop.description.substring(0, 117) + '…' : stop.description}
                </div>
                <span style="display: inline-block; font-size: 10px; font-weight: 600; padding: 2px 8px; border-radius: 20px; background: ${color}22; color: ${color}; border: 1px solid ${color}44;">
                  ${typeLabels[stop.type] || stop.type}
                </span>
              </div>
            `, { maxWidth: 240 })
            .addTo(map);

          markersRef.stops.push({ marker, type: stop.type });
        });

        // Hotel markers
        if (day.hotel && day.hotel.bookingUrl) {
          const icon = createHotelIcon(L);
          const marker = L.marker([day.hotel.lat, day.hotel.lng], { icon })
            .bindPopup(`
              <div style="font-family: 'DM Sans', sans-serif; min-width: 160px;">
                <div style="font-size: 10px; color: #9CA3AF; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.05em;">Hotel · ${day.label}</div>
                <div style="font-family: 'Playfair Display', serif; font-size: 14px; font-weight: 600; color: #1A1A1A; margin-bottom: 4px;">${day.hotel.name}</div>
                <div style="font-size: 11px; color: #5A5A5A;">${day.hotel.priceRange}</div>
              </div>
            `, { maxWidth: 220 })
            .addTo(map);

          markersRef.hotels.push(marker);
        }
      });

      mapInstanceRef.current = map;
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Filter markers
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    markersRef.stops.forEach(({ marker, type }) => {
      if (activeFilter === 'all' || activeFilter === type) {
        marker.addTo(mapInstanceRef.current);
      } else {
        marker.remove();
      }
    });

    markersRef.hotels.forEach((marker) => {
      if (activeFilter === 'all' || activeFilter === 'hotels') {
        marker.addTo(mapInstanceRef.current);
      } else {
        marker.remove();
      }
    });
  }, [activeFilter]);

  const filters = [
    { key: 'all', label: 'All', color: '#1A1A1A' },
    { key: 'historic', label: 'Historic', color: typeColors.historic },
    { key: 'beach', label: 'Beach', color: typeColors.beach },
    { key: 'food', label: 'Food', color: typeColors.food },
    { key: 'museum', label: 'Museum', color: typeColors.museum },
    { key: 'family', label: 'Family', color: typeColors.family },
    { key: 'hotels', label: 'Hotels', color: '#2C5F5D' },
  ];

  return (
    <div className="space-y-4">
      {/* Filter buttons */}
      <div className="flex flex-wrap gap-2">
        {filters.map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => setActiveFilter(key)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-dm font-semibold transition-all duration-200 border
              ${activeFilter === key
                ? 'text-white border-transparent shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}
            style={activeFilter === key ? { backgroundColor: color, borderColor: color } : {}}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: activeFilter === key ? 'rgba(255,255,255,0.7)' : color }}
            />
            {label}
          </button>
        ))}
      </div>

      {/* Map container */}
      <div className="relative rounded-xl overflow-hidden shadow-card border border-gray-100" style={{ height: '520px' }}>
        <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Legend */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-card p-4">
        <h3 className="text-xs font-dm font-semibold text-gray-500 uppercase tracking-wide mb-3">Legend</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {filters.slice(1).map(({ key, label, color }) => (
            <div key={key} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: color }} />
              <span className="text-xs font-dm text-gray-600">{label}</span>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <div className="w-8 h-px border-t-2 border-dashed flex-shrink-0" style={{ borderColor: '#C75B39' }} />
            <span className="text-xs font-dm text-gray-600">Route</span>
          </div>
        </div>
      </div>
    </div>
  );
}
