import React from 'react';
import { Lightbulb, ShieldAlert, Wrench, BarChart, FileJson } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { AIPrediction } from '../types';

interface AIPanelProps {
  prediction: AIPrediction | null;
  isLoading: boolean;
}

const RiskIndicator: React.FC<{ level: AIPrediction['riskLevel'] }> = ({ level }) => {
    const config = {
        Low: { color: 'bg-green-500', text: 'Low Risk' },
        Medium: { color: 'bg-yellow-500', text: 'Medium Risk' },
        High: { color: 'bg-red-500', text: 'High Risk' },
    };
    const { color, text } = config[level] || config['Low'];
    return (
        <div className="flex items-center space-x-2">
            <span className={`h-3 w-3 rounded-full ${color}`}></span>
            <span className="font-semibold">{text}</span>
        </div>
    );
};

export const AIPanel: React.FC<AIPanelProps> = ({ prediction, isLoading }) => {
  if (isLoading) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>AI Predictive Analysis</CardTitle>
                <Lightbulb className="h-5 w-5 text-brand-primary" />
            </CardHeader>
            <CardContent className="h-64 flex items-center justify-center">
                <div className="flex flex-col items-center space-y-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>
                    <p className="text-slate-400">Analyzing sensor data...</p>
                </div>
            </CardContent>
        </Card>
    );
  }

  if (!prediction) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>AI Predictive Analysis</CardTitle>
                <Lightbulb className="h-5 w-5 text-brand-primary" />
            </CardHeader>
            <CardContent className="h-64 flex items-center justify-center">
                <p className="text-slate-400">Awaiting data for analysis.</p>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Predictive Analysis</CardTitle>
        <Lightbulb className="h-5 w-5 text-brand-primary" />
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-slate-700/50 p-3 rounded-lg">
                <RiskIndicator level={prediction.riskLevel} />
            </div>
            <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="flex items-center justify-center space-x-2">
                    <BarChart className="h-4 w-4" />
                    <span>Confidence: {(prediction.confidenceScore * 100).toFixed(0)}%</span>
                </div>
            </div>
        </div>

        <div>
            <h3 className="font-semibold text-slate-300 flex items-center mb-2"><ShieldAlert className="h-4 w-4 mr-2 text-brand-primary" />Potential Failure Modes</h3>
            <ul className="list-disc list-inside space-y-1 text-slate-400 text-sm">
                {prediction.potentialFailureModes.map((mode, index) => <li key={index}>{mode}</li>)}
            </ul>
        </div>
        
        <div>
            <h3 className="font-semibold text-slate-300 flex items-center mb-2"><Wrench className="h-4 w-4 mr-2 text-brand-primary" />Recommendations</h3>
            <ul className="list-disc list-inside space-y-1 text-slate-400 text-sm">
                {prediction.recommendations.map((rec, index) => <li key={index}>{rec}</li>)}
            </ul>
        </div>

      </CardContent>
    </Card>
  );
};