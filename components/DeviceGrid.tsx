import { Device } from '@/lib/types';
import DeviceCard from './DeviceCard';
import FilterCheckbox from './FilterCheckbox';

interface DeviceGridProps {
  devices: Device[];
  showOnlyWithEvents: boolean;
  onFilterChange: (checked: boolean) => void;
  eventCount: number;
}

export default function DeviceGrid({ 
  devices, 
  showOnlyWithEvents, 
  onFilterChange, 
  eventCount 
}: DeviceGridProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Resource details
        </h2>
        <p className="text-sm text-gray-500">{devices.length} results</p>
      </div>
      
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          List of devices showcasing key device metrics like CPU, disk and throughput.
        </p>
        <FilterCheckbox
          checked={showOnlyWithEvents}
          onChange={onFilterChange}
          eventCount={eventCount}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {devices.map((device) => (
          <DeviceCard key={device.device_name} device={device} />
        ))}
      </div>
    </div>
  );
}

