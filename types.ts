
export interface SensorData {
  temperature: number; // in Celsius
  pressure: number; // in PSI
  vibration: number; // in mm/s
}

export enum SystemStatus {
  Normal = 'Normal',
  Warning = 'Warning',
  Critical = 'Critical'
}

export interface HistoricalDataPoint extends SensorData {
  timestamp: number;
}

export interface AIPrediction {
  predictedRUL: number; // Remaining Useful Life in hours
  riskLevel: 'Low' | 'Medium' | 'High';
  confidenceScore: number; // 0 to 1
  potentialFailureModes: string[];
  recommendations: string[];
}
