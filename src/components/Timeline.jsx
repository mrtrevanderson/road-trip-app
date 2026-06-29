import { MapPin } from 'lucide-react';

const cities = [
  { label: 'Jacksonville', sub: 'Day 1', color: '#E8B84B' },
  { label: 'St. Augustine', sub: 'Days 1–2', color: '#C75B39' },
  { label: 'Savannah', sub: 'Day 3', color: '#2C5F5D' },
  { label: 'Charleston', sub: 'Days 4–5', color: '#C75B39' },
  { label: 'Wilmington', sub: 'Day 6 stop', color: '#E8B84B' },
  { label: 'Raleigh', sub: 'Days 6–12', color: '#2C5F5D' },
];

export default function Timeline({ activeDay, days, onDaySelect }) {
  return (
    <aside className="hidden lg:block w-56 flex-shrink-0">
      <div className="sticky top-20 space-y-1">
        <h3 className="font-dm text-xs font-semibold text-gray-400 uppercase tracking-widest px-3 mb-3">
          Days
        </h3>
        {days.map((day, index) => (
          <button
            key={day.id}
            onClick={() => onDaySelect(day.id)}
            className={`w-full text-left px-3 py-2.5 rounded-lg transition-all duration-200 group
              ${activeDay === day.id
                ? 'bg-terracotta/10 border-l-3 border-terracotta'
                : 'hover:bg-gray-50 border-l-3 border-transparent'}`}
            style={activeDay === day.id ? { borderLeftWidth: '3px', borderLeftColor: '#C75B39' } : { borderLeftWidth: '3px', borderLeftColor: 'transparent' }}
          >
            <div className="flex items-center gap-2">
              <span className={`text-xs font-dm font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                ${activeDay === day.id ? 'bg-terracotta text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>
                {index + 1}
              </span>
              <div className="min-w-0">
                <div className="text-xs font-dm font-medium text-gray-700 truncate">
                  {day.overnight || 'Departure'}
                </div>
                <div className="text-xs text-gray-400 font-dm">{day.label}</div>
              </div>
            </div>
          </button>
        ))}

        {/* Route summary */}
        <div className="mt-6 px-3">
          <h3 className="font-dm text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Route
          </h3>
          <div className="relative">
            <div className="absolute left-2.5 top-2 bottom-2 w-px bg-gradient-to-b from-amber-gold via-terracotta to-teal-deep" />
            <div className="space-y-3">
              {cities.map((city, i) => (
                <div key={i} className="flex items-center gap-3 pl-1">
                  <div
                    className="w-4 h-4 rounded-full border-2 border-white flex-shrink-0 z-10"
                    style={{ backgroundColor: city.color }}
                  />
                  <div>
                    <div className="text-xs font-dm font-semibold text-gray-700">{city.label}</div>
                    <div className="text-xs text-gray-400 font-dm">{city.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
