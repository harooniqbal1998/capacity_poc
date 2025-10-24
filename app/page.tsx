'use client';

import { useEffect, useState } from 'react';
import { Device, SeverityStatus, KPI } from '@/lib/types';
import { generateDevices, updateDeviceKPI } from '@/lib/dataGenerator';
import { filterDevices } from '@/lib/utils';
import SummaryCards from '@/components/SummaryCards';
import DeviceGrid from '@/components/DeviceGrid';
import KPISelector from '@/components/KPISelector';

export default function Home() {
  const [allDevices, setAllDevices] = useState<Device[]>([]);
  const [severityFilter, setSeverityFilter] = useState<SeverityStatus | null>(null);
  const [showOnlyWithEvents, setShowOnlyWithEvents] = useState(false);
  const [showOnlyForecast, setShowOnlyForecast] = useState(false);
  const [selectedKPIs, setSelectedKPIs] = useState<(keyof KPI)[]>(['cpu', 'disk', 'throughput']);

  // Initialize devices on mount
  useEffect(() => {
    setAllDevices(generateDevices(6));
  }, []);

  // Real-time KPI updates every 1 minute
  useEffect(() => {
    const interval = setInterval(() => {
      setAllDevices(prevDevices =>
        prevDevices.map(device => updateDeviceKPI(device))
      );
    }, 30000); 

    return () => clearInterval(interval);
  }, []);

  // Filter devices based on active filters
  const filteredDevices = filterDevices(allDevices, {
    severity: severityFilter,
    showOnlyWithEvents,
    showOnlyForecast,
  });

  const devicesWithEvents = allDevices.filter(d => d.number_of_past_incidents > 0).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <span className="hover:text-gray-900 cursor-pointer">← AIOps summary</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Capacity and trend analyser
          </h1>
        </div>

        {/* Summary Cards */}
        <SummaryCards
          devices={allDevices}
          activeFilter={severityFilter}
          onFilterChange={setSeverityFilter}
          activeForecastFilter={showOnlyForecast}
          onForecastFilterChange={setShowOnlyForecast}
        />

        {/* KPI Selector and Device Grid Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              Resource details
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              List of devices showcasing key device metrics
            </p>
          </div>
          <KPISelector
            selectedKPIs={selectedKPIs}
            onKPIsChange={setSelectedKPIs}
          />
        </div>

        {/* Device Grid */}
        <DeviceGrid 
          devices={filteredDevices}
          showOnlyWithEvents={showOnlyWithEvents}
          onFilterChange={setShowOnlyWithEvents}
          eventCount={devicesWithEvents}
          selectedKPIs={selectedKPIs}
        />
      </div>
    </div>
  );
}
