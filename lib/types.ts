export interface KPI {
  cpu: number;
  disk: number;
  throughput: number;
  latency: number;
  memory: number;
  bandwidth: number;
  packet_loss: number;
  response_time: number;
}

export interface PastIncident {
  event_no: number;
  event_kpi: keyof KPI;
  event_occurred: string;
}

export interface Device {
  device_name: string;
  kpi: KPI;
  forecasted_metrics: (keyof KPI)[];
  number_of_past_incidents: number;
  list_of_past_incidents: PastIncident[];
}

export type SeverityStatus = 'critical' | 'warning' | 'healthy';

export interface FilterState {
  severity: SeverityStatus | null;
  showOnlyWithEvents: boolean;
  showOnlyForecast: boolean;
}

