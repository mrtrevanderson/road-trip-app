import { useState } from 'react';
import { CheckSquare, Square, RotateCcw, Printer, Package } from 'lucide-react';
import { tripData } from '../data/tripData';
import { useLocalStorage } from '../hooks/useLocalStorage';

const { categories } = tripData.packingList;
const allItems = categories.flatMap((c) => c.items.map((item) => `${c.name}::${item}`));

export default function PackingList() {
  const [checked, setChecked] = useLocalStorage('packing-checked', {});

  const totalItems = allItems.length;
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((checkedCount / totalItems) * 100);

  const toggle = (key) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const reset = () => {
    setChecked({});
  };

  const checkAll = () => {
    const all = {};
    allItems.forEach((key) => { all[key] = true; });
    setChecked(all);
  };

  return (
    <div>
      {/* Progress header */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-card p-5 mb-6 no-print">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-playfair text-xl font-semibold text-gray-900">Packing Progress</h3>
            <p className="text-sm text-gray-500 font-dm mt-0.5">
              {checkedCount} of {totalItems} items packed
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={checkAll}
              className="text-xs font-dm font-medium text-teal-deep border border-teal-deep/30 px-3 py-1.5 rounded-lg hover:bg-teal-deep/5 transition-colors"
            >
              Check All
            </button>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs font-dm font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw size={12} />
              Reset
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 text-xs font-dm font-medium text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
              aria-label="Print packing list"
            >
              <Printer size={12} />
              Print
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progress}%`,
              background: progress === 100
                ? 'linear-gradient(to right, #22C55E, #16A34A)'
                : 'linear-gradient(to right, #C75B39, #E8B84B)',
            }}
          />
        </div>
        <div className="flex justify-between text-xs font-dm text-gray-400 mt-1">
          <span>0%</span>
          <span className={`font-semibold ${progress === 100 ? 'text-green-600' : 'text-terracotta'}`}>
            {progress}% {progress === 100 ? '🎉 All packed!' : 'packed'}
          </span>
          <span>100%</span>
        </div>
      </div>

      {/* Print header (hidden on screen) */}
      <div className="hidden print:block mb-6">
        <h1 className="font-playfair text-3xl font-bold text-gray-900">Packing List</h1>
        <p className="font-dm text-gray-600">Jacksonville to Raleigh Road Trip · July 1–12, 2026</p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((category) => {
          const catChecked = category.items.filter((item) => checked[`${category.name}::${item}`]).length;
          const catTotal = category.items.length;
          const catDone = catChecked === catTotal;

          return (
            <div key={category.name} className={`bg-white rounded-xl border shadow-card print-section transition-all duration-200
              ${catDone ? 'border-green-100' : 'border-gray-100'}`}>
              {/* Category header */}
              <div className={`flex items-center justify-between px-5 py-4 border-b ${catDone ? 'border-green-50 bg-green-50/50' : 'border-gray-50'} rounded-t-xl`}>
                <div className="flex items-center gap-2">
                  <Package size={15} className={catDone ? 'text-green-500' : 'text-gray-400'} />
                  <h3 className={`font-playfair text-base font-semibold ${catDone ? 'text-green-700' : 'text-gray-900'}`}>
                    {category.name}
                  </h3>
                </div>
                <span className={`text-xs font-dm font-semibold px-2 py-0.5 rounded-full
                  ${catDone ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {catChecked}/{catTotal}
                </span>
              </div>

              {/* Items */}
              <ul className="p-4 space-y-1">
                {category.items.map((item) => {
                  const key = `${category.name}::${item}`;
                  const isChecked = !!checked[key];

                  return (
                    <li key={item}>
                      <button
                        onClick={() => toggle(key)}
                        className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg text-left transition-all duration-150 group
                          ${isChecked ? 'opacity-60' : 'hover:bg-gray-50'}`}
                        aria-label={`${isChecked ? 'Unpack' : 'Pack'} ${item}`}
                      >
                        {isChecked
                          ? <CheckSquare size={17} className="flex-shrink-0 text-green-500" />
                          : <Square size={17} className="flex-shrink-0 text-gray-300 group-hover:text-gray-400 transition-colors" />
                        }
                        <span className={`text-sm font-dm ${isChecked ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                          {item}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
