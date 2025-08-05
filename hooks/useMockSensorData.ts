
import { useState, useEffect, useCallback } from 'react';
import type { SensorData, HistoricalDataPoint } from '../types';
import { INITIAL_SENSOR_DATA } from '../constants';

const MAX_HISTORY = 100;

export const useMockSensorData = () => {
  const [sensorData, setSensorData] = useState<SensorData>(INITIAL_SENSOR_DATA);
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return;
    }
    
    const interval = setInterval(() => {
      setSensorData(prevData => {
        const newTemp = prevData.temperature + (Math.random() - 0.48) * 2;
        const newPressure = prevData.pressure + (Math.random() - 0.49) * 4;
        const newVibration = prevData.vibration + (Math.random() - 0.5) * 0.2;

        const newData: SensorData = {
          temperature: Math.max(20, Math.min(120, newTemp)),
          pressure: Math.max(100, Math.min(220, newPressure)),
          vibration: Math.max(0.1, Math.min(10, newVibration)),
        };
        
        setHistoricalData(prevHistory => {
            const newPoint = { ...newData, timestamp: Date.now() };
            const updatedHistory = [...prevHistory, newPoint];
            return updatedHistory.length > MAX_HISTORY ? updatedHistory.slice(1) : updatedHistory;
        });

        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const overrideSensorData = useCallback((newData: SensorData) => {
    setIsPaused(true);
    setSensorData(newData);
    setHistoricalData(prevHistory => {
        const newPoint = { ...newData, timestamp: Date.now() };
        const updatedHistory = [...prevHistory, newPoint];
        return updatedHistory.length > MAX_HISTORY ? updatedHistory.slice(1) : updatedHistory;
    });
  }, []);
  
  const resumeSimulation = useCallback(() => {
      setIsPaused(false);
  }, []);

  return { sensorData, historicalData, overrideSensorData, resumeSimulation, isPaused };
};
