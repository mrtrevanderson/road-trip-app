import { Star, MapPin, ExternalLink, Home, DollarSign, TrendingUp, Car } from 'lucide-react';
import { tripData } from '../data/tripData';
import { useState } from 'react';

const weatherData = tripData.weather || [];

function StarRating({ count }) {
  if (!count) return null;
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="text-amber-gold fill-amber-gold" />
      ))}
    </div>
  );
}

function WeatherBadge({ city }) {
  const w = weatherData.find((d) => d.city === city);
  if (!w) return null;
  return (
    <div className="flex items-center gap-3 text-xs font-dm text-gray-500 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2 mt-3">
      <span className="text-lg">☀️</span>
      <div>
        <div className="font-semibold text-gray-700">{w.city} in July</div>
        <div>Avg high: <strong>{w.avgHigh}°F</strong> · Rain: ~{w.rainfall}" · {w.humidity} humidity</div>
      </div>
    </div>
  );
}

function BudgetCalculator({ totalEstimate }) {
  const [mpg, setMpg] = useState(30);
  const [gasPrice, setGasPrice] = useState(3.50);
  const fuelCost = ((tripData.tripStats.totalMiles / mpg) * gasPrice).toFixed(0);

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-card p-5 mb-6">
      <div className="flex items-center gap-2 mb-4">
        <DollarSign size={16} className="text-teal-deep" />
        <h3 className="font-playfair text-lg font-semibold text-gray-900">Budget Estimator</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <div className="text-xs font-dm text-gray-500 mb-1">Est. Hotel Total</div>
          <div className="font-playfair text-2xl font-bold text-teal-deep">${totalEstimate.toLocaleString()}</div>
          <div className="text-xs text-gray-400 font-dm mt-1">based on mid-range rates</div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <div className="text-xs font-dm text-gray-500 mb-1">Est. Fuel Cost</div>
          <div className="font-playfair text-2xl font-bold text-terracotta">${fuelCost}</div>
          <div className="text-xs text-gray-400 font-dm mt-1">{tripData.tripStats.totalMiles} mi total</div>
        </div>
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <div className="text-xs font-dm text-gray-500 mb-1">Combined Estimate</div>
          <div className="font-playfair text-2xl font-bold text-amber-600">
            ${(totalEstimate + parseInt(fuelCost)).toLocaleString()}
          </div>
          <div className="text-xs text-gray-400 font-dm mt-1">hotels + fuel</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-dm text-gray-600 mb-1.5">
            <Car size={11} className="inline mr-1" />MPG ({mpg} mpg)
          </label>
          <input
            type="range" min="15" max="50" value={mpg}
            onChange={(e) => setMpg(parseInt(e.target.value))}
            className="w-full accent-terracotta"
          />
        </div>
        <div>
          <label className="block text-xs font-dm text-gray-600 mb-1.5">
            Gas Price (${gasPrice.toFixed(2)}/gal)
          </label>
          <input
            type="range" min="2.50" max="5.00" step="0.10" value={gasPrice}
            onChange={(e) => setGasPrice(parseFloat(e.target.value))}
            className="w-full accent-terracotta"
          />
        </div>
      </div>
    </div>
  );
}

export default function HotelsView() {
  const hotelDays = tripData.days.filter((d) => d.hotel);

  // Estimate total hotel cost (use mid-range of price ranges)
  const estimateFromRange = (range) => {
    if (!range || range === 'N/A') return 0;
    const nums = range.match(/\d+/g);
    if (!nums || nums.length < 2) return 0;
    return Math.round((parseInt(nums[0]) + parseInt(nums[1])) / 2);
  };

  // Deduplicate hotels by name, summing nights
  const hotelMap = {};
  hotelDays.forEach((day) => {
    const h = day.hotel;
    if (!h || !h.name) return;
    if (!hotelMap[h.name]) {
      hotelMap[h.name] = { hotel: h, nights: 0, firstDate: day.date };
    }
    hotelMap[h.name].nights += 1;
  });

  const uniqueHotels = Object.values(hotelMap).map(({ hotel, nights, firstDate }) => ({
    hotel,
    nights,
    dateRange: new Date(firstDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  }));

  const totalEstimateRaw = uniqueHotels.reduce((acc, { hotel, nights }) => {
    return acc + estimateFromRange(hotel.priceRange) * nights;
  }, 0);
  const totalEstimate = totalEstimateRaw;

  const car = tripData.rentalCar;

  return (
    <div className="space-y-6">
      {/* Rental Car Card */}
      {car && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-card overflow-hidden">
          <div className="h-2" style={{ background: 'linear-gradient(to right, #C75B39, #E8B84B)' }} />
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <Car size={16} className="text-terracotta" />
              <h3 className="font-playfair text-lg font-semibold text-gray-900">Rental Car</h3>
              <span className="text-xs font-dm font-semibold bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded-full">Booked ✓</span>
            </div>
            <div className="text-base font-playfair font-semibold text-gray-800 mb-1">{car.vehicle}</div>
            <div className="text-sm font-dm text-gray-500 mb-3">{car.company} via Costco Travel · ${car.totalPrice} due at agency</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs font-dm font-semibold text-gray-500 uppercase tracking-wide mb-1">Pick-Up</div>
                <div className="text-sm font-dm font-semibold text-gray-800">Jul 1 · 8:30 PM</div>
                <div className="text-xs text-gray-500 font-dm mt-0.5">{car.pickup.location}</div>
                <div className="text-xs text-gray-400 font-dm">Ph: {car.pickup.phone}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="text-xs font-dm font-semibold text-gray-500 uppercase tracking-wide mb-1">Drop-Off</div>
                <div className="text-sm font-dm font-semibold text-gray-800">Jul 7 · 12:00 PM</div>
                <div className="text-xs text-gray-500 font-dm mt-0.5">{car.dropoff.location}</div>
                <div className="text-xs text-gray-400 font-dm">Ph: {car.dropoff.phone}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-dm">
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Costco #{car.costcoConfirmation}</span>
              <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Enterprise #{car.enterpriseConfirmation}</span>
              <span className="bg-amber-50 text-amber-700 border border-amber-100 px-2 py-1 rounded-full">Bring Costco membership card!</span>
            </div>
          </div>
        </div>
      )}

      <BudgetCalculator totalEstimate={totalEstimate} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {uniqueHotels.map(({ hotel, nights, dateRange }) => (
          <div key={hotel.name} className="bg-white rounded-xl border border-gray-100 shadow-card overflow-hidden hover:shadow-card-hover transition-shadow">
            {/* Color bar */}
            <div
              className="h-2"
              style={{ background: hotel.stars ? 'linear-gradient(to right, #2C5F5D, #C75B39)' : 'linear-gradient(to right, #E8B84B, #F43F5E)' }}
            />
            <div className="p-5">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1">
                  <h3 className="font-playfair text-xl font-semibold text-gray-900 mb-1 leading-snug">
                    {hotel.name}
                  </h3>
                  <StarRating count={hotel.stars} />
                </div>
                {hotel.bookingUrl && (
                  <a
                    href={hotel.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 bg-terracotta text-white text-xs font-dm font-semibold px-4 py-2 rounded-lg hover:bg-terracotta/90 transition-colors"
                    aria-label={`Book ${hotel.name}`}
                  >
                    Book Now
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>

              <div className="flex items-center flex-wrap gap-3 mb-3 text-xs font-dm">
                <span className="flex items-center gap-1 text-gray-500">
                  <MapPin size={11} />
                  {hotel.address}
                </span>
              </div>

              <div className="flex items-center gap-2 flex-wrap mb-3">
                <span className="bg-teal-deep/10 text-teal-deep text-xs font-dm font-semibold px-2.5 py-1 rounded-full">
                  {nights} {nights === 1 ? 'night' : 'nights'}
                </span>
                {hotel.priceRange && hotel.priceRange !== 'N/A' && (
                  <span className="bg-amber-50 text-amber-700 text-xs font-dm font-semibold px-2.5 py-1 rounded-full border border-amber-100">
                    {hotel.priceRange}
                  </span>
                )}
                {dateRange && (
                  <span className="text-xs text-gray-400 font-dm">From {dateRange}</span>
                )}
              </div>

              {hotel.notes && (
                <p className="text-sm text-gray-600 font-dm italic leading-relaxed mb-3">
                  "{hotel.notes}"
                </p>
              )}

              {hotel.alternates && hotel.alternates.length > 0 && (
                <div className="border-t border-gray-50 pt-3 mt-3">
                  <div className="text-xs font-dm font-semibold text-gray-400 uppercase tracking-wide mb-2">Alternatives</div>
                  <ul className="space-y-1">
                    {hotel.alternates.map((alt, i) => (
                      <li key={i} className="text-xs text-gray-500 font-dm flex gap-2">
                        <span className="text-gray-300 flex-shrink-0">·</span>
                        {alt}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <WeatherBadge city={hotel.address.split(',')[1]?.trim() ? `${hotel.address.split(',').slice(1).join(',').trim()}` : hotel.address} />
            </div>
          </div>
        ))}
      </div>

      {/* Weather summary */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-card p-5">
        <h3 className="font-playfair text-lg font-semibold text-gray-900 mb-4">July Weather Along the Route</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {tripData.weather.map((w) => (
            <div key={w.city} className="bg-gradient-to-b from-blue-50 to-orange-50 rounded-xl p-3 text-center border border-blue-100">
              <div className="text-2xl mb-1">☀️</div>
              <div className="text-xs font-dm font-bold text-gray-800 mb-2 leading-tight">{w.city.split(',')[0]}</div>
              <div className="text-lg font-playfair font-bold text-orange-600">{w.avgHigh}°F</div>
              <div className="text-xs text-gray-500 font-dm">High</div>
              <div className="text-xs text-blue-500 font-dm mt-1">~{w.rainfall}" rain</div>
              <div className="text-xs text-gray-400 font-dm">{w.humidity} humidity</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
