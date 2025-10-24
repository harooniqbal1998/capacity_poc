import { KPI } from '@/lib/types';
import { useState } from 'react';

interface KPISelectorProps {
  selectedKPIs: (keyof KPI)[];
  onKPIsChange: (kpis: (keyof KPI)[]) => void;
}

const ALL_KPIS: (keyof KPI)[] = [
  'cpu',
  'disk',
  'throughput',
  'latency',
  'memory',
  'bandwidth',
  'packet_loss',
  'response_time',
];

export default function KPISelector({ selectedKPIs, onKPIsChange }: KPISelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleKPIToggle = (kpi: keyof KPI) => {
    if (selectedKPIs.includes(kpi)) {
      // If already selected and we have more than 3, remove it
      if (selectedKPIs.length > 3) {
        onKPIsChange(selectedKPIs.filter(k => k !== kpi));
      }
    } else {
      // If not selected, add it (but limit to max selection if needed)
      if (selectedKPIs.length < 3) {
        onKPIsChange([...selectedKPIs, kpi]);
      } else {
        // Replace the first selected KPI
        onKPIsChange([...selectedKPIs.slice(1), kpi]);
      }
    }
  };

  const isSelected = (kpi: keyof KPI) => selectedKPIs.includes(kpi);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
          />
        </svg>
        Configure KPIs
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4">
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-gray-900">
                Select 3 Primary KPIs
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Choose which metrics to display on device cards
              </p>
            </div>

            <div className="space-y-2">
              {ALL_KPIS.map((kpi) => {
                const selected = isSelected(kpi);
                const selectionIndex = selectedKPIs.indexOf(kpi);
                
                return (
                  <button
                    key={kpi}
                    onClick={() => handleKPIToggle(kpi)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                      selected
                        ? 'bg-blue-50 border border-blue-200 text-blue-900'
                        : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="capitalize font-medium">
                      {kpi.replace('_', ' ')}
                    </span>
                    {selected && (
                      <span className="flex items-center gap-1">
                        <span className="text-xs text-blue-600 font-semibold">
                          #{selectionIndex + 1}
                        </span>
                        <svg
                          className="w-4 h-4 text-blue-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-gray-200">
              <button
                onClick={() => {
                  onKPIsChange(['cpu', 'disk', 'throughput']);
                  setIsOpen(false);
                }}
                className="w-full px-3 py-2 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
              >
                Reset to Default
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

