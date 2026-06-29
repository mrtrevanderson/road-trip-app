import { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Navigation, Moon } from 'lucide-react';

const stats = [
  { label: 'Miles', value: 820, icon: Navigation, suffix: '' },
  { label: 'Drive Hours', value: 12, icon: Clock, suffix: 'hrs' },
  { label: 'Cities', value: 6, icon: MapPin, suffix: '' },
  { label: 'Nights', value: 11, icon: Moon, suffix: '' },
];

function AnimatedNumber({ target, duration = 1200 }) {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCurrent(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{current}</span>;
}

export default function Header({ activeTab, onTabChange }) {
  const tabs = ['Itinerary', 'Map', 'Hotels', 'Packing List'];

  return (
    <header className="relative overflow-hidden">
      {/* Hero */}
      <div
        className="relative py-16 px-6 text-center"
        style={{
          background: 'linear-gradient(135deg, #2C5F5D 0%, #1a3b3a 40%, #C75B39 100%)',
        }}
      >
        {/* Decorative road lines */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-full border-l-2 border-dashed border-white" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white/90 text-sm font-dm px-4 py-1.5 rounded-full mb-5 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-amber-gold animate-pulse" />
            July 1–12, 2026 · Atlantic Coast Adventure
          </div>

          <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white leading-tight mb-3">
            Jacksonville to Raleigh
          </h1>
          <p className="font-playfair text-xl md:text-2xl text-white/80 italic mb-10">
            Road Trip 2026
          </p>

          {/* Stats bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {stats.map(({ label, value, icon: Icon, suffix }) => (
              <div
                key={label}
                className="bg-white/12 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white"
              >
                <Icon size={16} className="mx-auto mb-1 text-amber-gold" />
                <div className="font-playfair text-2xl font-bold">
                  <AnimatedNumber target={value} />
                  {suffix && <span className="text-base ml-0.5">{suffix}</span>}
                </div>
                <div className="text-xs text-white/70 font-dm mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation tabs */}
      <nav
        className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm"
        aria-label="Main navigation"
      >
        <div className="max-w-5xl mx-auto px-4 flex gap-1 overflow-x-auto no-print">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`
                flex-shrink-0 px-5 py-4 text-sm font-dm font-medium border-b-2 transition-all duration-200
                ${activeTab === tab
                  ? 'border-terracotta text-terracotta'
                  : 'border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300'}
              `}
            >
              {tab}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}
