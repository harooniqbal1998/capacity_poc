import { Device, SeverityStatus } from '@/lib/types';
import { calculateDeviceSeverity } from '@/lib/utils';
import ForecastCard from './ForecastCard';
import CurrentStatusCard from './CurrentStatusCard';

interface SummaryCardsProps {
  devices: Device[];
  activeFilter: SeverityStatus | null;
  onFilterChange: (severity: SeverityStatus | null) => void;
  activeForecastFilter: boolean;
  onForecastFilterChange: (active: boolean) => void;
}

export default function SummaryCards({
  devices,
  activeFilter,
  onFilterChange,
  activeForecastFilter,
  onForecastFilterChange,
}: SummaryCardsProps) {
  const forecastCount = devices.filter(d => d.forecasted_metrics.length > 0).length;
  
  const statusCounts = devices.reduce(
    (acc, device) => {
      const severity = calculateDeviceSeverity(device.kpi);
      acc[severity]++;
      return acc;
    },
    { critical: 0, warning: 0, healthy: 0 }
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <ForecastCard 
        count={forecastCount} 
        isActive={activeForecastFilter}
        onFilterChange={onForecastFilterChange}
      />
      <CurrentStatusCard
        counts={statusCounts}
        activeFilter={activeFilter}
        onFilterChange={onFilterChange}
      />
    </div>
  );
}

