import { Device, KPI } from '@/lib/types';
import { getKpiColorClass } from '@/lib/utils';
import IncidentTooltip from './IncidentTooltip';
import HiddenKPIsTooltip from './HiddenKPIsTooltip';

interface DeviceCardProps {
  device: Device;
  selectedKPIs: (keyof KPI)[];
}

export default function DeviceCard({ device, selectedKPIs }: DeviceCardProps) {
  // All KPIs
  const allKPIs: (keyof KPI)[] = [
    'cpu',
    'disk',
    'throughput',
    'latency',
    'memory',
    'bandwidth',
    'packet_loss',
    'response_time',
  ];

  // Visible KPIs based on user selection
  const visibleKpis: [keyof KPI, number][] = selectedKPIs.map(kpi => [
    kpi,
    device.kpi[kpi]
  ]);

  // Hidden KPIs (all KPIs not selected) for tooltip
  const hiddenKpis: [keyof KPI, number][] = allKPIs
    .filter(kpi => !selectedKPIs.includes(kpi))
    .map(kpi => [kpi, device.kpi[kpi]]);

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-all">
      <div className="space-y-4">
        {/* Device Name */}
        <div className="flex items-start justify-between">
          <h3 className="text-base font-semibold text-gray-900">
            {device.device_name}
          </h3>
          <div className="flex items-center gap-2">
            <HiddenKPIsTooltip kpis={hiddenKpis} />
            <IncidentTooltip
              incidents={device.list_of_past_incidents}
              count={device.number_of_past_incidents}
            />
          </div>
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
      </div>
    </div>
  );
}

