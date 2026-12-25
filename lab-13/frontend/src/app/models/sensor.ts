export type SensorStatus = 'active' | 'inactive' | 'maintenance';

export interface SensorInput {
  name: string;
  location: string;
  district?: string;
  status: SensorStatus;
  batteryLevel: number;
  noiseLevel: number;
  isOnline: boolean;
}

export interface Sensor extends SensorInput {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface SensorPage {
  data: Sensor[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface SensorSummary {
  total: number;
  active: number;
  inactive: number;
  lowBattery: number;
  avgBattery: number | null;
  avgNoise: number | null;
  maxNoise: number | null;
}

export interface SensorQuery {
  search: string;
  status: SensorStatus | '';
  sort: 'createdAt' | 'batteryLevel' | 'noiseLevel';
}
