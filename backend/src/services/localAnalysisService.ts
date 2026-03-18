import type { AIAnalysisResult } from "./aiService.js";

const categoryRules: Array<{
  category: AIAnalysisResult["category"];
  keywords: string[];
  department: string;
  baseEta: number;
}> = [
  {
    category: "Road",
    keywords: ["pothole", "road", "footpath", "drain", "street", "bridge", "sidewalk"],
    department: "Road & Infrastructure",
    baseEta: 5
  },
  {
    category: "Water",
    keywords: ["water", "leakage", "pipeline", "pipe", "flood", "overflow", "supply"],
    department: "Water Supply Department",
    baseEta: 4
  },
  {
    category: "Sanitation",
    keywords: ["garbage", "waste", "sewage", "trash", "sanitation", "dump", "smell"],
    department: "Sanitation Department",
    baseEta: 3
  },
  {
    category: "Electricity",
    keywords: ["streetlight", "power", "electricity", "transformer", "wire", "outage", "spark"],
    department: "Electricity Department",
    baseEta: 2
  }
];

const severityKeywords = {
  Critical: ["danger", "urgent", "accident", "spark", "flood", "hospital", "school", "collapsed"],
  High: ["blocked", "overflow", "leakage", "broken", "not working", "damaged"],
  Medium: ["since", "issue", "problem", "repair"],
  Low: []
} as const;

const severityOrder: AIAnalysisResult["severity"][] = ["Low", "Medium", "High", "Critical"];

function detectCategory(text: string) {
  const normalized = text.toLowerCase();
  const match = categoryRules
    .map((rule) => ({
      rule,
      score: rule.keywords.filter((keyword) => normalized.includes(keyword)).length
    }))
    .sort((left, right) => right.score - left.score)[0];

  if (!match || match.score === 0) {
    return {
      category: "Other" as const,
      department: "Manual Review",
      baseEta: 6,
      confidence: 0.45
    };
  }

  return {
    category: match.rule.category,
    department: match.rule.department,
    baseEta: match.rule.baseEta,
    confidence: Math.min(0.55 + match.score * 0.12, 0.95)
  };
}

function detectSeverity(text: string, hasImage: boolean) {
  const normalized = text.toLowerCase();
  let level: AIAnalysisResult["severity"] = "Medium";
  let score = 0.56;

  for (const [candidate, keywords] of Object.entries(severityKeywords) as Array<
    [AIAnalysisResult["severity"], readonly string[]]
  >) {
    const matches = keywords.filter((keyword) => normalized.includes(keyword)).length;
    if (matches > 0) {
      level = candidate;
      score = Math.min(0.58 + matches * 0.1, 0.96);
      break;
    }
  }

  if (hasImage && level === "High") {
    level = "Critical";
    score = Math.min(score + 0.05, 0.98);
  }

  return {
    severity: level,
    confidence: score
  };
}

export function analyzeLocally(text: string, hasImage = false): AIAnalysisResult {
  const category = detectCategory(text);
  const severity = detectSeverity(text, hasImage);
  const severityIndex = severityOrder.indexOf(severity.severity);
  const predictedResolutionDays = Math.max(category.baseEta - Math.min(severityIndex, 2), 1);

  return {
    category: category.category,
    severity: severity.severity,
    department: category.department,
    predictedResolutionDays,
    confidence: {
      category: Number(category.confidence.toFixed(3)),
      severity: Number(severity.confidence.toFixed(3))
    },
    modelVersion: "local-hybrid-v1"
  };
}
