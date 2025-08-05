
import { GoogleGenAI, Type } from "@google/genai";
import type { SensorData, AIPrediction } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const predictionSchema = {
  type: Type.OBJECT,
  properties: {
    predictedRUL: { 
      type: Type.NUMBER, 
      description: "Predicted Remaining Useful Life in operating hours." 
    },
    riskLevel: { 
      type: Type.STRING,
      enum: ["Low", "Medium", "High"],
      description: "The overall risk level of imminent failure." 
    },
    confidenceScore: {
      type: Type.NUMBER,
      description: "A score from 0.0 to 1.0 indicating the model's confidence in its prediction."
    },
    potentialFailureModes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of the most likely failure modes (e.g., 'Bearing Failure', 'Overheating')."
    },
    recommendations: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "A list of actionable maintenance recommendations."
    }
  },
  required: ["predictedRUL", "riskLevel", "confidenceScore", "potentialFailureModes", "recommendations"]
};


export const getPredictiveMaintenanceAnalysis = async (data: SensorData): Promise<AIPrediction> => {
  const prompt = `
    Analyze the following sensor data from an industrial motor and provide a predictive maintenance analysis.
    Current Sensor Data:
    - Temperature: ${data.temperature}°C
    - Pressure: ${data.pressure} PSI
    - Vibration: ${data.vibration} mm/s

    Based on this data, provide a detailed analysis in the requested JSON format. The analysis should include the predicted Remaining Useful Life (RUL), risk level, potential failure modes, and actionable recommendations.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: predictionSchema
      },
    });

    const jsonText = response.text.trim();
    const prediction = JSON.parse(jsonText);
    return prediction as AIPrediction;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Return a default/error state object that matches the type
    return {
      predictedRUL: 0,
      riskLevel: 'High',
      confidenceScore: 0,
      potentialFailureModes: ["API Error"],
      recommendations: ["Could not retrieve analysis. Check console for errors."]
    };
  }
};
