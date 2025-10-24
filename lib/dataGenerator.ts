import { Device, KPI, PastIncident } from './types';

const KPI_KEYS: (keyof KPI)[] = [
  'cpu',
  'disk',
  'throughput',
  'latency',
  'memory',
  'bandwidth',
  'packet_loss',
  'response_time'
];

// Generate KPI values that are mostly healthy (25-45) with rare spikes
function generateHealthyValue(): number {
  const rand = Math.random();
  
  // 95% chance: healthy range (25-45)
  if (rand < 0.95) {
    return Math.floor(Math.random() * 20) + 25;
  }
  // 3% chance: warning range (60-80)
  else if (rand < 0.98) {
    return Math.floor(Math.random() * 20) + 60;
  }
  // 2% chance: critical range (80-95)
  else {
    return Math.floor(Math.random() * 15) + 80;
  }
}

function generateRandomKPI(): KPI {
  return {
    cpu: generateHealthyValue(),
    disk: generateHealthyValue(),
    throughput: generateHealthyValue(),
    latency: generateHealthyValue(),
    memory: generateHealthyValue(),
    bandwidth: generateHealthyValue(),
    packet_loss: generateHealthyValue(),
    response_time: generateHealthyValue(),
  };
}

function generatePastIncidents(count: number): PastIncident[] {
  const incidents: PastIncident[] = [];
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const daysAgo = Math.floor(Math.random() * 30);
    const hoursAgo = Math.floor(Math.random() * 24);
    const eventDate = new Date(now.getTime() - (daysAgo * 24 + hoursAgo) * 60 * 60 * 1000);
    
    incidents.push({
      event_no: i + 1,
      event_kpi: KPI_KEYS[Math.floor(Math.random() * KPI_KEYS.length)],
      event_occurred: eventDate.toISOString(),
    });
  }
  
  return incidents.sort((a, b) => 
    new Date(b.event_occurred).getTime() - new Date(a.event_occurred).getTime()
  );
}

function generateForecastedMetrics(): (keyof KPI)[] {
  const shouldHaveForecast = Math.random() > 0.5;
  if (!shouldHaveForecast) return [];
  
  const count = Math.floor(Math.random() * 3) + 1;
  const shuffled = [...KPI_KEYS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function generateDevices(count: number = 48): Device[] {
  const devices: Device[] = [];
  
  for (let i = 1; i <= count; i++) {
    // First device always has incidents, others have 40% chance
    const isFirstDevice = i === 1;
    const incidentCount = isFirstDevice 
      ? Math.floor(Math.random() * 3) + 2  // 2-4 incidents for first device
      : (Math.random() > 0.6 ? Math.floor(Math.random() * 5) : 0);
    
    devices.push({
      device_name: `FTD-Primary-DC${i}`,
      kpi: generateRandomKPI(),
      forecasted_metrics: generateForecastedMetrics(),
      number_of_past_incidents: incidentCount,
      list_of_past_incidents: generatePastIncidents(incidentCount),
    });
  }
  
  return devices;
}

// Update device KPIs with Markov-like process: small deviations with rare spikes
export function updateDeviceKPI(device: Device): Device {
  const currentKpi = device.kpi;
  
  // 5% chance of spike, 95% chance of small Markov-like changes
  const shouldSpike = Math.random() < 0.05;
  
  // 10% chance to update forecasted metrics
  const shouldUpdateForecast = Math.random() < 0.1;
  
  if (shouldSpike) {
    // Spike: jump to a high value then gradually come back down
    const spikeKpi = Math.random() < 0.5 ? 'cpu' : Math.random() < 0.5 ? 'disk' : 'throughput';
    const spikeValue = Math.floor(Math.random() * 20) + 75; // 75-95 range
    
    return {
      ...device,
      kpi: {
        ...currentKpi,
        [spikeKpi]: spikeValue,
      },
      forecasted_metrics: shouldUpdateForecast ? generateForecastedMetrics() : device.forecasted_metrics,
    };
  }
  
  // Markov-like process: small deviation (-10 to +10) from current value
  const updateValue = (current: number): number => {
    // If value is high (>70), bias towards going down
    // If value is very low (<20), bias towards going up
    // Otherwise, random walk
    let change: number;
    
    if (current > 70) {
      // Bias downward for high values
      change = Math.floor(Math.random() * 15) - 10; // -10 to +5
    } else if (current < 20) {
      // Bias upward for very low values
      change = Math.floor(Math.random() * 15) - 5; // -5 to +10
    } else {
      // Random walk for normal values
      change = Math.floor(Math.random() * 21) - 10; // -10 to +10
    }
    
    const newValue = current + change;
    return Math.max(15, Math.min(100, newValue)); // Clamp between 15-100
  };
  
  return {
    ...device,
    kpi: {
      cpu: updateValue(currentKpi.cpu),
      disk: updateValue(currentKpi.disk),
      throughput: updateValue(currentKpi.throughput),
      latency: updateValue(currentKpi.latency),
      memory: updateValue(currentKpi.memory),
      bandwidth: updateValue(currentKpi.bandwidth),
      packet_loss: updateValue(currentKpi.packet_loss),
      response_time: updateValue(currentKpi.response_time),
    },
    forecasted_metrics: shouldUpdateForecast ? generateForecastedMetrics() : device.forecasted_metrics,
  };
}

