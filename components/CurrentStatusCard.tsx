import { SeverityStatus } from '@/lib/types';

interface StatusCount {
  critical: number;
  warning: number;
  healthy: number;
}

interface CurrentStatusCardProps {
  counts: StatusCount;
  activeFilter: SeverityStatus | null;
  onFilterChange: (severity: SeverityStatus | null) => void;
}

export default function CurrentStatusCard({
  counts,
  activeFilter,
  onFilterChange,
}: CurrentStatusCardProps) {
  const statusConfig = [
    {
      status: 'critical' as SeverityStatus,
      label: 'Critical',
      count: counts.critical,
      bgColor: 'bg-red-500',
      textColor: 'text-red-600',
      hoverBg: 'hover:bg-red-50',
      activeBg: 'bg-red-50 ring-2 ring-red-500',
    },
    {
      status: 'warning' as SeverityStatus,
      label: 'Warning',
      count: counts.warning,
      bgColor: 'bg-yellow-500',
      textColor: 'text-yellow-600',
      hoverBg: 'hover:bg-yellow-50',
      activeBg: 'bg-yellow-50 ring-2 ring-yellow-500',
    },
    {
      status: 'healthy' as SeverityStatus,
      label: 'Healthy',
      count: counts.healthy,
      bgColor: 'bg-blue-500',
      textColor: 'text-blue-600',
      hoverBg: 'hover:bg-blue-50',
      activeBg: 'bg-blue-50 ring-2 ring-blue-500',
    },
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium text-gray-600">
            Current device status
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            {counts.critical + counts.warning + counts.healthy} total
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {statusConfig.map(({ status, label, count, bgColor, textColor, hoverBg, activeBg }) => (
            <button
              key={status}
              onClick={() => onFilterChange(activeFilter === status ? null : status)}
              className={`p-4 rounded-lg border border-gray-200 transition-all cursor-pointer ${
                activeFilter === status ? activeBg : `${hoverBg}`
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${bgColor}`} />
                <span className="text-xs font-medium text-gray-600">{label}</span>
              </div>
              <div className={`text-3xl font-bold ${textColor}`}>{count}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

