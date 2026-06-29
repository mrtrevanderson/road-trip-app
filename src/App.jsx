import { useState, useCallback } from 'react';
import Header from './components/Header';
import Timeline from './components/Timeline';
import DayCard from './components/DayCard';
import MapView from './components/MapView';
import HotelsView from './components/HotelsView';
import PackingList from './components/PackingList';
import TripStats from './components/TripStats';
import { tripData } from './data/tripData';

export default function App() {
  const [activeTab, setActiveTab] = useState('Itinerary');
  const [activeDay, setActiveDay] = useState(1);
  const [expandedDays, setExpandedDays] = useState(new Set([1]));

  const toggleDay = useCallback((dayId) => {
    setExpandedDays((prev) => {
      const next = new Set(prev);
      if (next.has(dayId)) {
        next.delete(dayId);
      } else {
        next.add(dayId);
      }
      return next;
    });
    setActiveDay(dayId);
  }, []);

  const handleDaySelect = useCallback((dayId) => {
    setExpandedDays((prev) => new Set([...prev, dayId]));
    setActiveDay(dayId);
    setTimeout(() => {
      document.getElementById(`day-${dayId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }, []);

  return (
    <div className="min-h-screen paper-texture font-dm">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-5xl mx-auto px-4 py-8" id="main-content">
        {activeTab === 'Itinerary' && (
          <div className="flex gap-8">
            <Timeline
              days={tripData.days}
              activeDay={activeDay}
              onDaySelect={handleDaySelect}
            />
            <div className="flex-1 min-w-0">
              <TripStats />
              <div className="space-y-4">
                {tripData.days.map((day, index) => (
                  <DayCard
                    key={day.id}
                    day={day}
                    index={index}
                    isActive={expandedDays.has(day.id)}
                    onToggle={() => toggleDay(day.id)}
                  />
                ))}
              </div>
              <div className="mt-10 text-center py-8 border-t border-gray-100">
                <p className="font-playfair text-gray-500 italic text-lg mb-1">
                  "Not all those who wander are lost."
                </p>
                <p className="font-dm text-xs text-gray-400">
                  Jacksonville → St. Augustine → Savannah → Charleston → Raleigh · July 2026
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Map' && (
          <section aria-label="Interactive route map">
            <div className="mb-5">
              <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-1">Route Map</h2>
              <p className="text-sm text-gray-500 font-dm">
                Interactive map of all stops. Click any marker for details.
              </p>
            </div>
            <MapView />
          </section>
        )}

        {activeTab === 'Hotels' && (
          <section aria-label="Hotel accommodations">
            <div className="mb-6">
              <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-1">Where You're Staying</h2>
              <p className="text-sm text-gray-500 font-dm">
                Accommodations for all 11 nights, plus budget estimates and weather info.
              </p>
            </div>
            <HotelsView />
          </section>
        )}

        {activeTab === 'Packing List' && (
          <section aria-label="Packing checklist">
            <div className="mb-6">
              <h2 className="font-playfair text-2xl font-bold text-gray-900 mb-1">Packing List</h2>
              <p className="text-sm text-gray-500 font-dm">
                Check items off as you pack — progress is saved automatically.
              </p>
            </div>
            <PackingList />
          </section>
        )}
      </main>
    </div>
  );
}
