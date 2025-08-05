import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { ThreeScene } from './components/ThreeScene';
import { DataPanel } from './components/DataPanel';
import { ChartPanel } from './components/ChartPanel';
import { AIPanel } from './components/AIPanel';
import { SimulationPanel } from './components/SimulationPanel';
import { Footer } from './components/Footer';
import { useMockSensorData } from './hooks/useMockSensorData';
import { getPredictiveMaintenanceAnalysis } from './services/geminiService';
import { SystemStatus, type SensorData, type AIPrediction } from './types';
import { SENSOR_THRESHOLDS } from './constants';
import 'lucide-react';

const App: React.FC = () => {
  const { sensorData, historicalData, overrideSensorData, resumeSimulation, isPaused } = useMockSensorData();
  const [operatingHours, setOperatingHours] = useState(4380);
  const [prediction, setPrediction] = useState<AIPrediction | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if(!isPaused) {
        setOperatingHours(prev => prev + 1);
      }
    }, 3600); // Increment every hour (in simulation time)
    return () => clearInterval(timer);
  }, [isPaused]);

  const systemStatus = useMemo<SystemStatus>(() => {
    if (
      sensorData.temperature >= SENSOR_THRESHOLDS.temperature.critical ||
      sensorData.pressure >= SENSOR_THRESHOLDS.pressure.critical ||
      sensorData.vibration >= SENSOR_THRESHOLDS.vibration.critical
    ) {
      return SystemStatus.Critical;
    }
    if (
      sensorData.temperature >= SENSOR_THRESHOLDS.temperature.warning ||
      sensorData.pressure >= SENSOR_THRESHOLDS.pressure.warning ||
      sensorData.vibration >= SENSOR_THRESHOLDS.vibration.warning
    ) {
      return SystemStatus.Warning;
    }
    return SystemStatus.Normal;
  }, [sensorData]);

  const runAnalysis = useCallback(async (data: SensorData) => {
    setIsAiLoading(true);
    const result = await getPredictiveMaintenanceAnalysis(data);
    setPrediction(result);
    setIsAiLoading(false);
  }, []);

  // Run analysis on initial load
  useEffect(() => {
    runAnalysis(sensorData);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSimulation = (simData: SensorData) => {
    overrideSensorData(simData);
    runAnalysis(simData);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - 3D View & Simulation */}
          <div className="lg:col-span-2 space-y-6">
            <ThreeScene status={systemStatus} />
            <SimulationPanel 
                initialData={sensorData} 
                onSimulate={handleSimulation}
                onResume={resumeSimulation}
                isPaused={isPaused}
            />
          </div>

          {/* Right Column - Data & AI */}
          <div className="space-y-6">
            <DataPanel
              data={sensorData}
              status={systemStatus}
              operatingHours={operatingHours}
              predictedRul={prediction?.predictedRUL ?? null}
            />
            <AIPanel prediction={prediction} isLoading={isAiLoading} />
          </div>

          {/* Full-width bottom row - Chart */}
          <div className="lg:col-span-3">
             <ChartPanel data={historicalData} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;