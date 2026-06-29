import { Star, MapPin, ExternalLink, Home } from 'lucide-react';

export default function HotelCard({ hotel, dates, compact = false }) {
  if (!hotel) return null;

  const stars = hotel.stars ? Array.from({ length: hotel.stars }, (_, i) => i) : null;

  return (
    <div className={`bg-teal-deep/5 border border-teal-deep/15 rounded-xl p-4 ${compact ? '' : 'mt-2'}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Home size={14} className="text-teal-deep flex-shrink-0" />
            <span className="text-xs font-dm font-semibold text-teal-deep uppercase tracking-wide">
              Overnight
            </span>
            {dates && (
              <span className="text-xs text-gray-400 font-dm">{dates}</span>
            )}
          </div>

          <h4 className="font-playfair text-base font-semibold text-gray-900 mb-1">
            {hotel.name}
          </h4>

          <div className="flex items-center flex-wrap gap-3 mb-2">
            {stars && (
              <div className="flex gap-0.5">
                {stars.map((i) => (
                  <Star key={i} size={12} className="text-amber-gold fill-amber-gold" />
                ))}
              </div>
            )}
            {hotel.priceRange && hotel.priceRange !== 'N/A' && (
              <span className="text-xs font-dm font-medium text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                {hotel.priceRange}
              </span>
            )}
          </div>

          {hotel.address && (
            <div className="flex items-start gap-1.5 mb-2">
              <MapPin size={12} className="text-gray-400 flex-shrink-0 mt-0.5" />
              <span className="text-xs text-gray-500 font-dm">{hotel.address}</span>
            </div>
          )}

          {hotel.notes && (
            <p className="text-xs text-gray-600 font-dm leading-relaxed mb-2 italic">
              {hotel.notes}
            </p>
          )}

          {hotel.alternates && hotel.alternates.length > 0 && (
            <div className="mt-2">
              <span className="text-xs font-dm text-gray-400 block mb-1">Alternates:</span>
              <ul className="space-y-0.5">
                {hotel.alternates.map((alt, i) => (
                  <li key={i} className="text-xs text-gray-500 font-dm flex gap-1.5">
                    <span className="text-gray-300">·</span>
                    {alt}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {hotel.bookingUrl && (
          <a
            href={hotel.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-1.5 bg-terracotta text-white text-xs font-dm font-semibold px-3 py-2 rounded-lg hover:bg-terracotta/90 transition-colors"
            aria-label={`Book ${hotel.name} (opens in new tab)`}
          >
            Book
            <ExternalLink size={11} />
          </a>
        )}
      </div>
    </div>
  );
}
