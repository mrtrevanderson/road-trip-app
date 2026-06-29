import { Navigation, Clock, MapPin, Moon, TrendingUp, TrendingDown, Share2, CheckCircle } from 'lucide-react';
import { tripData } from '../data/tripData';
import { useState } from 'react';

export default function TripStats() {
  const [copied, setCopied] = useState(false);
  const { tripStats } = tripData;

  const handleShare = async () => {
    const text = `🚗 Jacksonville to Raleigh Road Trip · July 1–12, 2026
📍 ${tripStats.totalMiles} miles · ⏱ ${tripStats.totalDrivingHours} hours driving
🏙 ${tripStats.totalCities} cities · 🌙 ${tripStats.totalNights} nights
Route: Jacksonville → St. Augustine → Savannah → Charleston → Wilmington → Raleigh`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert('Could not copy to clipboard');
    }
  };

  const stats = [
    { label: 'Total Miles', value: tripStats.totalMiles.toLocaleString(), icon: Navigation, color: 'bg-terracotta/10 text-terracotta' },
    { label: 'Drive Hours', value: `~${tripStats.totalDrivingHours} hrs`, icon: Clock, color: 'bg-amber-50 text-amber-600' },
    { label: 'Cities', value: tripStats.totalCities, icon: MapPin, color: 'bg-teal-deep/10 text-teal-deep' },
    { label: 'Nights Away', value: tripStats.totalNights, icon: Moon, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-card p-5 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-playfair text-xl font-semibold text-gray-900">Trip at a Glance</h3>
        <button
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 text-xs font-dm font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
          aria-label="Copy trip summary to clipboard"
        >
          {copied ? (
            <>
              <CheckCircle size={12} className="text-green-500" />
              <span className="text-green-600">Copied!</span>
            </>
          ) : (
            <>
              <Share2 size={12} />
              Share
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className={`rounded-xl p-3 text-center ${color.split(' ')[0]}`}>
            <Icon size={18} className={`mx-auto mb-1 ${color.split(' ')[1]}`} />
            <div className={`font-playfair text-2xl font-bold ${color.split(' ')[1]}`}>{value}</div>
            <div className="text-xs font-dm text-gray-500 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-gray-50 pt-4">
        <div className="flex items-center gap-3 bg-orange-50 rounded-xl p-3">
          <TrendingUp size={18} className="text-orange-500 flex-shrink-0" />
          <div>
            <div className="text-xs font-dm text-gray-500">Longest Drive</div>
            <div className="text-sm font-dm font-semibold text-gray-800">{tripStats.longestDrive.route}</div>
            <div className="text-xs text-gray-500 font-dm">{tripStats.longestDrive.miles} mi · {tripStats.longestDrive.hours} hrs</div>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-green-50 rounded-xl p-3">
          <TrendingDown size={18} className="text-green-500 flex-shrink-0" />
          <div>
            <div className="text-xs font-dm text-gray-500">Shortest Drive</div>
            <div className="text-sm font-dm font-semibold text-gray-800">{tripStats.shortestDrive.route}</div>
            <div className="text-xs text-gray-500 font-dm">{tripStats.shortestDrive.miles} mi · {tripStats.shortestDrive.hours} hr</div>
          </div>
        </div>
      </div>
    </div>
  );
}
