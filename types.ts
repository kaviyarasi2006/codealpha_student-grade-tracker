
export interface Student {
  id: string;
  name: string;
  subject: string;
  score: number;
}

export interface ClassStats {
  average: number;
  highest: number;
  lowest: number;
  count: number;
}

export interface PerformanceAnalysis {
  summary: string;
  strengths: string[];
  recommendations: string[];
}
