import { KPI } from '@/lib/types';
import { useState } from 'react';

interface HiddenKPIsTooltipProps {
  kpis: [keyof KPI, number][];
}

export default function HiddenKPIsTooltip({ kpis }: HiddenKPIsTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Determine the severity of the worst KPI
  const maxValue = Math.max(...kpis.map(([_, value]) => value));
  const hasCritical = maxValue > 80;
  const hasWarning = maxValue > 60;

  const getKpiColor = (value: number) => {
    if (value > 80) return 'text-red-600 font-semibold';
    if (value > 60) return 'text-yellow-600 font-semibold';
    return 'text-gray-700';
  };

  const getButtonColor = () => {
    if (hasCritical) return 'text-red-600 hover:text-red-700 hover:bg-red-50';
    if (hasWarning) return 'text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50';
    return 'text-gray-600 hover:text-gray-900 hover:bg-gray-50';
  };

  return (
    <div className="relative">
      <button
        className={`flex items-center gap-1.5 px-2 py-1 text-xs font-medium rounded transition-colors ${getButtonColor()}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <svg
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          />
        </svg>
        More KPIs
      </button>

      {isHovered && (
        <div
          className="absolute z-50 bottom-full left-0 mb-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg p-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <h4 className="text-xs font-semibold text-gray-700 mb-3">
            Additional Metrics
          </h4>
          <div className="space-y-2">
            {kpis.map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between text-xs p-2 bg-gray-50 rounded"
              >
                <span className="capitalize text-gray-600">
                  {String(key).replace('_', ' ')}
                </span>
                <span className={`font-mono ${getKpiColor(value)}`}>
                  {value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

