import { useState } from 'react';
import { ChevronDown, Car, MapPin, Calendar } from 'lucide-react';
import StopDetail from './StopDetail';
import HotelCard from './HotelCard';
import { useLocalStorage } from '../hooks/useLocalStorage';

const dayColors = [
  'from-amber-400 to-orange-400',
  'from-blue-400 to-cyan-400',
  'from-emerald-400 to-teal-400',
  'from-red-400 to-rose-400',
  'from-violet-400 to-purple-400',
  'from-pink-400 to-fuchsia-400',
  'from-teal-400 to-emerald-400',
  'from-slate-400 to-gray-400',
];

function DrivingBadge({ driving }) {
  if (!driving) return null;
  return (
    <div className="flex items-center gap-3 bg-terracotta/8 border border-terracotta/15 rounded-xl px-4 py-3 mb-4">
      <div className="flex-shrink-0 w-8 h-8 bg-terracotta/15 rounded-full flex items-center justify-center">
        <Car size={15} className="text-terracotta" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-dm font-medium text-gray-800 truncate">{driving.from}</span>
          <div className="flex items-center gap-1 flex-shrink-0">
            <div className="w-4 h-px border-t border-dashed border-terracotta" />
            <div className="w-4 h-px border-t border-dashed border-terracotta" />
            <div className="w-2 h-px border-t border-dashed border-terracotta" />
            <span className="text-terracotta">→</span>
          </div>
          <span className="text-sm font-dm font-medium text-gray-800 truncate">{driving.to}</span>
        </div>
        {driving.stops && (
          <div className="text-xs text-gray-500 font-dm mt-0.5">
            Via: {driving.stops.join(', ')}
          </div>
        )}
      </div>
      <div className="flex-shrink-0 text-right">
        <div className="text-sm font-dm font-bold text-terracotta">{driving.miles} mi</div>
        <div className="text-xs text-gray-500 font-dm">{driving.hours} hrs</div>
      </div>
    </div>
  );
}

export default function DayCard({ day, index, isActive, onToggle }) {
  const [notes, setNotes] = useLocalStorage(`day-notes-${day.id}`, '');
  const gradientClass = dayColors[index % dayColors.length];

  const dateFormatted = new Date(day.date + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      id={`day-${day.id}`}
      className={`bg-white rounded-xl shadow-card border transition-all duration-200 overflow-hidden
        ${isActive ? 'border-terracotta/30 shadow-card-hover timeline-active' : 'border-gray-100 hover:shadow-card-hover'}`}
    >
      {/* Day header — clickable */}
      <button
        onClick={onToggle}
        className="w-full text-left px-5 py-4 flex items-center gap-4 group"
        aria-expanded={isActive}
        aria-controls={`day-content-${day.id}`}
      >
        {/* Day number pill */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${gradientClass} flex flex-col items-center justify-center text-white`}>
          <span className="text-xs font-dm font-bold leading-none">{day.label.split(' ')[0]}</span>
          <span className="text-lg font-playfair font-bold leading-none">{index + 1}</span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <Calendar size={12} className="text-gray-400 flex-shrink-0" />
            <span className="text-xs text-gray-400 font-dm">{dateFormatted}</span>
            {day.driving && (
              <span className="text-xs font-dm text-terracotta bg-terracotta/8 px-2 py-0.5 rounded-full">
                {day.driving.miles} mi drive
              </span>
            )}
          </div>
          <h2 className="font-playfair text-lg font-semibold text-gray-900 leading-snug truncate pr-4">
            {day.title}
          </h2>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin size={11} className="text-gray-400 flex-shrink-0" />
            <span className="text-xs text-gray-500 font-dm">
              {day.overnight ? `Overnight: ${day.overnight}` : 'Departure day'}
            </span>
          </div>
        </div>

        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-gray-400 transition-transform duration-300 group-hover:text-terracotta
            ${isActive ? 'rotate-180 text-terracotta' : ''}`}
        />
      </button>

      {/* Expandable content */}
      <div
        id={`day-content-${day.id}`}
        className={`day-content ${isActive ? 'expanded' : 'collapsed'}`}
      >
        <div className="px-5 pb-5 border-t border-gray-50 pt-4">
          {/* Driving info */}
          <DrivingBadge driving={day.driving} />

          {/* Stops */}
          <div className="space-y-4 mb-4">
            {day.stops.map((stop) => (
              <StopDetail key={stop.id} stop={stop} />
            ))}
          </div>

          {/* Hotel */}
          {day.hotel && <HotelCard hotel={day.hotel} />}

          {/* Day notes */}
          <div className="mt-4">
            <label htmlFor={`notes-${day.id}`} className="block text-xs font-dm font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
              Personal Notes
            </label>
            <textarea
              id={`notes-${day.id}`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add your own notes for this day…"
              rows={2}
              className="w-full text-sm font-dm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta/50 transition-all placeholder-gray-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
