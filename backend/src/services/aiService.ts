import axios from "axios";
import { env } from "../config/env.js";
import { analyzeLocally } from "./localAnalysisService.js";

export interface AIAnalysisResult {
  category: "Road" | "Water" | "Sanitation" | "Electricity" | "Other";
  severity: "Low" | "Medium" | "High" | "Critical";
  department: string;
  predictedResolutionDays: number;
  confidence: {
    category: number;
    severity: number;
  };
  modelVersion: string;
}

const fallbackAnalysis: AIAnalysisResult = {
  category: "Other",
  severity: "Medium",
  department: "Manual Review",
  predictedResolutionDays: 7,
  confidence: {
    category: 0.1,
    severity: 0.1
  },
  modelVersion: "fallback-v1"
};

export async function analyzeComplaint(text: string, locationContext?: string, hasImage = false) {
  const combinedText = locationContext ? `${text}. near ${locationContext}` : text;

  if (!env.AI_SERVICE_URL) {
    return analyzeLocally(combinedText, hasImage);
  }

  try {
    const response = await axios.post<AIAnalysisResult>(
      `${env.AI_SERVICE_URL}/analyze`,
      {
        text: combinedText,
        locationContext,
        hasImage
      },
      {
        timeout: 4000
      }
    );

    return {
      ...response.data,
      modelVersion: response.data.modelVersion || "hybrid-v1"
      };
  } catch {
    return analyzeLocally(combinedText, hasImage) ?? fallbackAnalysis;
  }
}
