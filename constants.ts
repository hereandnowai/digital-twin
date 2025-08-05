
import { SensorData } from './types';

export const INITIAL_SENSOR_DATA: SensorData = {
  temperature: 65,
  pressure: 150,
  vibration: 1.2
};

export const SENSOR_THRESHOLDS = {
  temperature: {
    warning: 85,
    critical: 100
  },
  pressure: {
    warning: 180,
    critical: 200
  },
  vibration: {
    warning: 4.5,
    critical: 7.1
  }
};

export const STATUS_COLORS: { [key: string]: string } = {
  Normal: 'hsl(142.1, 70.6%, 45.3%)', // green-500
  Warning: 'hsl(47.9, 95.8%, 53.1%)', // yellow-400
  Critical: 'hsl(0, 84.2%, 60.2%)' // red-600
};
