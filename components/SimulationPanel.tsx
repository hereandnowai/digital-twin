import React, { useState, useEffect } from 'react';
import { Beaker, Play, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { SensorData } from '../types';

interface SimulationPanelProps {
  initialData: SensorData;
  onSimulate: (data: SensorData) => void;
  onResume: () => void;
  isPaused: boolean;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({ initialData, onSimulate, onResume, isPaused }) => {
  const [simData, setSimData] = useState<SensorData>(initialData);
  const [hasChanged, setHasChanged] = useState(false);

  useEffect(() => {
    if (!isPaused) {
      setSimData(initialData);
      setHasChanged(false);
    }
  }, [initialData, isPaused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasChanged(true);
    const { name, value } = e.target;
    setSimData(prev => ({ ...prev, [name]: Number(value) }));
  };
  
  const handleSliderChange = (name: keyof SensorData, value: number) => {
    setHasChanged(true);
    setSimData(prev => ({...prev, [name]: value}));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSimulate(simData);
  };
  
  const handleResume = () => {
    onResume();
    setHasChanged(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>What-If Simulation</CardTitle>
        <Beaker className="h-5 w-5 text-brand-primary" />
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="temperature" className="text-sm font-medium text-slate-400">Temperature ({simData.temperature.toFixed(1)} °C)</label>
            <input 
              type="range"
              id="temperature"
              name="temperature"
              min="20"
              max="120"
              step="0.1"
              value={simData.temperature}
              onChange={(e) => handleSliderChange('temperature', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div>
            <label htmlFor="pressure" className="text-sm font-medium text-slate-400">Pressure ({simData.pressure.toFixed(0)} PSI)</label>
            <input 
              type="range"
              id="pressure"
              name="pressure"
              min="100"
              max="220"
              step="1"
              value={simData.pressure}
              onChange={(e) => handleSliderChange('pressure', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
           <div>
            <label htmlFor="vibration" className="text-sm font-medium text-slate-400">Vibration ({simData.vibration.toFixed(2)} mm/s)</label>
            <input 
              type="range"
              id="vibration"
              name="vibration"
              min="0.1"
              max="10"
              step="0.1"
              value={simData.vibration}
              onChange={(e) => handleSliderChange('vibration', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
          </div>
          <div className="flex space-x-2">
            <Button type="submit" className="w-full" disabled={!hasChanged}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Run Analysis
            </Button>
            {isPaused && (
                <Button type="button" variant="secondary" onClick={handleResume} className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Resume Live
                </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};