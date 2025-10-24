import { Device, KPI } from '@/lib/types';
import DeviceCard from './DeviceCard';
import FilterCheckbox from './FilterCheckbox';

interface DeviceGridProps {
  devices: Device[];
  showOnlyWithEvents: boolean;
  onFilterChange: (checked: boolean) => void;
  eventCount: number;
  selectedKPIs: (keyof KPI)[];
}

export default function DeviceGrid({ 
  devices, 
  showOnlyWithEvents, 
  onFilterChange, 
  eventCount,
  selectedKPIs
}: DeviceGridProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{devices.length} results</p>
        <FilterCheckbox
          checked={showOnlyWithEvents}
          onChange={onFilterChange}
          eventCount={eventCount}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {devices.map((device) => (
          <DeviceCard 
            key={device.device_name} 
            device={device}
            selectedKPIs={selectedKPIs}
          />
        ))}
      </div>
    </div>
  );
}

