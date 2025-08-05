import React from 'react';
import { Thermometer, Zap, Waves, Gauge, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { SensorData, SystemStatus } from '../types';
import { SENSOR_THRESHOLDS } from '../constants';

interface DataPanelProps {
  data: SensorData;
  status: SystemStatus;
  operatingHours: number;
  predictedRul: number | null;
}

const getStatusColor = (status: SystemStatus) => {
  switch (status) {
    case SystemStatus.Normal:
      return 'text-green-400';
    case SystemStatus.Warning:
      return 'text-yellow-400';
    case SystemStatus.Critical:
      return 'text-red-500';
  }
};

const getMetricColor = (value: number, thresholds: { warning: number, critical: number }) => {
    if (value >= thresholds.critical) return 'text-red-500';
    if (value >= thresholds.warning) return 'text-yellow-400';
    return 'text-green-400';
}

export const DataPanel: React.FC<DataPanelProps> = ({ data, status, operatingHours, predictedRul }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>System Status</CardTitle>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${getStatusColor(status).replace('text-','bg-')}`}></div>
          <span className={`font-semibold ${getStatusColor(status)}`}>{status}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
            {/* Sensor Readings */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-slate-700/50 p-3 rounded-lg text-center">
                    <Thermometer className="mx-auto h-6 w-6 text-brand-primary mb-1" />
                    <p className="text-xs text-slate-400">Temperature</p>
                    <p className={`text-lg font-bold ${getMetricColor(data.temperature, SENSOR_THRESHOLDS.temperature)}`}>{data.temperature.toFixed(1)} °C</p>
                </div>
                 <div className="bg-slate-700/50 p-3 rounded-lg text-center">
                    <Zap className="mx-auto h-6 w-6 text-brand-primary mb-1" />
                    <p className="text-xs text-slate-400">Pressure</p>
                    <p className={`text-lg font-bold ${getMetricColor(data.pressure, SENSOR_THRESHOLDS.pressure)}`}>{data.pressure.toFixed(0)} PSI</p>
                </div>
                 <div className="bg-slate-700/50 p-3 rounded-lg text-center">
                    <Waves className="mx-auto h-6 w-6 text-brand-primary mb-1" />
                    <p className="text-xs text-slate-400">Vibration</p>
                    <p className={`text-lg font-bold ${getMetricColor(data.vibration, SENSOR_THRESHOLDS.vibration)}`}>{data.vibration.toFixed(2)} mm/s</p>
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="bg-slate-700/50 p-3 rounded-lg flex items-center space-x-3">
                    <Clock className="h-8 w-8 text-brand-primary" />
                    <div>
                        <p className="text-xs text-slate-400">Operating Hours</p>
                        <p className="text-lg font-bold">{operatingHours.toLocaleString()}</p>
                    </div>
                </div>
                 <div className="bg-slate-700/50 p-3 rounded-lg flex items-center space-x-3">
                    <Gauge className="h-8 w-8 text-brand-primary" />
                    <div>
                        <p className="text-xs text-slate-400">Predicted RUL</p>
                        <p className="text-lg font-bold">{predictedRul !== null ? `${predictedRul.toLocaleString()} hrs` : 'Calculating...'}</p>
                    </div>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
};