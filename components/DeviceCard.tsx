import { Device, KPI } from '@/lib/types';
import { getKpiColorClass } from '@/lib/utils';
import IncidentTooltip from './IncidentTooltip';
import { useState } from 'react';

interface DeviceCardProps {
  device: Device;
}

export default function DeviceCard({ device }: DeviceCardProps) {
  const [showAll, setShowAll] = useState(false);

  // Only show CPU, Disk, and Throughput
  const visibleKpis: [keyof KPI, number][] = [
    ['cpu', device.kpi.cpu],
    ['disk', device.kpi.disk],
    ['throughput', device.kpi.throughput],
  ];

  // Hidden KPIs that are warning (>60) or critical (>80)
  const hiddenKpis: [keyof KPI, number][] = [
    ['latency', device.kpi.latency],
    ['memory', device.kpi.memory],
    ['bandwidth', device.kpi.bandwidth],
    ['packet_loss', device.kpi.packet_loss],
    ['response_time', device.kpi.response_time],
  ];

  const problematicHiddenKpis = hiddenKpis.filter(([_, value]) => value > 60);

  // Collect additional info items (only hidden problematic KPIs)
  type AdditionalItem = {
    type: 'hidden_kpi';
    key: string;
    value: number;
    display: string;
    color: string;
  };

  const additionalItems: AdditionalItem[] = problematicHiddenKpis.map(([key, value]) => ({
    type: 'hidden_kpi' as const,
    key: String(key),
    value,
    display: `${key.replace('_', ' ')}: ${value}%`,
    color: value > 80 ? 'red' : 'yellow',
  }));

  const hasMultipleItems = additionalItems.length > 1;
  const displayedItems = showAll ? additionalItems : additionalItems.slice(0, 1);

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'red':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'yellow':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-all">
      <div className="space-y-4">
        {/* Device Name */}
        <div className="flex items-start justify-between">
          <h3 className="text-base font-semibold text-gray-900">
            {device.device_name}
          </h3>
          <IncidentTooltip
            incidents={device.list_of_past_incidents}
            count={device.number_of_past_incidents}
          />
        </div>

        {/* KPI Row - CPU, Disk, Throughput */}
        <div className="flex gap-2">
          {visibleKpis.map(([key, value]) => (
            <div
              key={key}
              className={`flex-1 px-3 py-2 rounded-md border transition-colors ${getKpiColorClass(value)}`}
            >
              <div className="flex flex-col">
                <span className="text-xs font-medium capitalize text-gray-600 mb-1">
                  {key.replace('_', ' ')}
                </span>
                <span className="text-lg font-bold">{value}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Forecasted Metrics - Always visible */}
        <div className='flex flex-col gap-2'>
        {device.forecasted_metrics.length > 0 && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 flex-wrap">
      
              <span className="text-xs font-medium text-gray-600">
                Forecasted:
              </span>
              {device.forecasted_metrics.map((metric) => (
                <span
                  key={metric}
                  className="px-2 py-1 text-xs font-medium bg-purple-50 text-purple-700 rounded border border-purple-200"
                >
                  {metric.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Additional Info: Hidden Problematic KPIs */}
        {additionalItems.length > 0 && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 flex-wrap">
              {displayedItems.map((item) => (
                <span
                  key={`${item.type}-${item.key}`}
                  className={`px-2 py-1 text-xs font-medium rounded border ${getColorClasses(item.color)}`}
                >
                  {item.display}
                </span>
              ))}
              {hasMultipleItems && (
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="px-2 py-1 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded border border-gray-200 transition-colors"
                >
                  {showAll ? 'Show less' : `+${additionalItems.length - 1} more`}
                </button>
              )}
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

