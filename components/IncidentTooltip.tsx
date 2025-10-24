import { PastIncident } from '@/lib/types';
import { useState } from 'react';

interface IncidentTooltipProps {
  incidents: PastIncident[];
  count: number;
}

export default function IncidentTooltip({ incidents, count }: IncidentTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);

  if (count === 0) return null;

  return (
    <div className="relative">
      <button
        className="flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded transition-colors"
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
            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        {count} {count === 1 ? 'event' : 'events'}
      </button>

      {isHovered && (
        <div
          className="absolute z-50 bottom-full left-0 mb-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg p-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <h4 className="text-xs font-semibold text-gray-700 mb-3">
            Past Incidents
          </h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {incidents.map((incident) => (
              <div
                key={incident.event_no}
                className="text-xs p-2 bg-gray-50 rounded border border-gray-100"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-gray-900">
                    Event #{incident.event_no}
                  </span>
                  <span className="text-gray-500 font-mono text-[10px]">
                    {incident.event_kpi}
                  </span>
                </div>
                <div className="text-gray-600">
                  {new Date(incident.event_occurred).toLocaleString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

