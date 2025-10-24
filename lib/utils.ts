import { Device, KPI, SeverityStatus } from './types';

export function calculateDeviceSeverity(kpi: KPI): SeverityStatus {
  const values = Object.values(kpi);
  const maxValue = Math.max(...values);
  
  if (maxValue > 80) return 'critical';
  if (maxValue > 60) return 'warning';
  return 'healthy';
}

export function getKpiColorClass(value: number): string {
  if (value > 80) return 'bg-red-50 text-red-700 border-red-200';
  if (value > 60) return 'bg-yellow-50 text-yellow-700 border-yellow-200';
  return 'bg-gray-50 text-gray-700 border-gray-200';
}

export function getSeverityColor(severity: SeverityStatus): string {
  switch (severity) {
    case 'critical':
      return 'bg-red-500';
    case 'warning':
      return 'bg-yellow-500';
    case 'healthy':
      return 'bg-blue-500';
  }
}

export function getSeverityBgColor(severity: SeverityStatus): string {
  switch (severity) {
    case 'critical':
      return 'bg-red-500/10 border-red-500/20';
    case 'warning':
      return 'bg-yellow-500/10 border-yellow-500/20';
    case 'healthy':
      return 'bg-blue-500/10 border-blue-500/20';
  }
}

export function filterDevices(
  devices: Device[],
  filterState: { severity: SeverityStatus | null; showOnlyWithEvents: boolean; showOnlyForecast: boolean }
): Device[] {
  return devices.filter(device => {
    const severity = calculateDeviceSeverity(device.kpi);
    
    if (filterState.severity && severity !== filterState.severity) {
      return false;
    }
    
    if (filterState.showOnlyWithEvents && device.number_of_past_incidents === 0) {
      return false;
    }
    
    if (filterState.showOnlyForecast && device.forecasted_metrics.length === 0) {
      return false;
    }
    
    return true;
  });
}

