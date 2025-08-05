import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { HistoricalDataPoint } from '../types';

interface ChartPanelProps {
  data: HistoricalDataPoint[];
}

type MetricKey = 'temperature' | 'pressure' | 'vibration';

const METRIC_CONFIG = {
  temperature: { name: 'Temperature', color: '#ef4444', unit: '°C' },
  pressure: { name: 'Pressure', color: '#3b82f6', unit: 'PSI' },
  vibration: { name: 'Vibration', color: '#eab308', unit: 'mm/s' },
};

export const ChartPanel: React.FC<ChartPanelProps> = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>('temperature');

  const formatXAxis = (tickItem: number) => {
    return new Date(tickItem).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };
  
  const selectedConfig = METRIC_CONFIG[selectedMetric];

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Historical Data Trend</CardTitle>
        <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value as MetricKey)}
            className="bg-slate-700 border border-slate-600 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
        >
          <option value="temperature">Temperature</option>
          <option value="pressure">Pressure</option>
          <option value="vibration">Vibration</option>
        </select>
      </CardHeader>
      <CardContent className="flex-grow">
        <ResponsiveContainer width="100%" height={250}>
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis dataKey="timestamp" tickFormatter={formatXAxis} stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} unit={selectedConfig.unit} domain={['auto', 'auto']} />
            <Tooltip
                contentStyle={{ 
                    backgroundColor: 'rgba(30, 41, 59, 0.8)',
                    borderColor: '#475569'
                }}
                labelStyle={{ color: '#cbd5e1' }}
            />
            <Legend />
            <Line 
                type="monotone" 
                dataKey={selectedMetric} 
                name={selectedConfig.name}
                stroke={selectedConfig.color}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};