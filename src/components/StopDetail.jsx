import { Lightbulb, Utensils, Star, Clock } from 'lucide-react';

const typeConfig = {
  historic: { label: 'Historic', bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200' },
  beach: { label: 'Beach', bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
  food: { label: 'Food & Drinks', bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
  museum: { label: 'Museum', bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
  transit: { label: 'Transit', bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-200' },
  family: { label: 'Family', bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-200' },
};

const priceColor = {
  '$': 'text-green-600',
  '$$': 'text-amber-600',
  '$$$': 'text-orange-600',
};

export default function StopDetail({ stop }) {
  const config = typeConfig[stop.type] || typeConfig.transit;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-card p-5 transition-shadow hover:shadow-card-hover">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center flex-wrap gap-2 mb-2">
            <span className={`inline-flex text-xs font-dm font-semibold px-2.5 py-1 rounded-full border ${config.bg} ${config.text} ${config.border}`}>
              {config.label}
            </span>
            {stop.duration && (
              <span className="inline-flex items-center gap-1 text-xs text-gray-500 font-dm">
                <Clock size={11} />
                {stop.duration}
              </span>
            )}
          </div>
          <h3 className="font-playfair text-lg font-semibold text-gray-900 leading-snug">
            {stop.name}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 font-dm leading-relaxed mb-4">
        {stop.description}
      </p>

      {/* Highlights */}
      {stop.highlights && stop.highlights.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Star size={13} className="text-amber-gold" fill="#E8B84B" />
            <span className="text-xs font-dm font-semibold text-gray-700 uppercase tracking-wide">Highlights</span>
          </div>
          <ul className="space-y-1.5">
            {stop.highlights.map((h, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-600 font-dm">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-terracotta mt-1.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Food */}
      {stop.food && stop.food.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <Utensils size={13} className="text-teal-deep" />
            <span className="text-xs font-dm font-semibold text-gray-700 uppercase tracking-wide">Where to Eat</span>
          </div>
          <div className="space-y-2">
            {stop.food.map((f, i) => (
              <div key={i} className="flex items-start gap-2 bg-gray-50 rounded-lg px-3 py-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-dm font-semibold text-gray-800">{f.name}</span>
                    <span className={`text-xs font-bold font-dm ${priceColor[f.priceRange] || 'text-gray-500'}`}>
                      {f.priceRange}
                    </span>
                    <span className="text-xs text-gray-400 capitalize font-dm">{f.type}</span>
                  </div>
                  <p className="text-xs text-gray-500 font-dm mt-0.5 leading-relaxed">{f.vibe}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      {stop.tips && stop.tips.length > 0 && (
        <div className="bg-amber-50 border border-amber-100 rounded-lg p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={13} className="text-amber-600" />
            <span className="text-xs font-dm font-semibold text-amber-800 uppercase tracking-wide">Pro Tips</span>
          </div>
          <ul className="space-y-1">
            {stop.tips.map((tip, i) => (
              <li key={i} className="text-xs text-amber-900 font-dm flex gap-2">
                <span className="flex-shrink-0">→</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
