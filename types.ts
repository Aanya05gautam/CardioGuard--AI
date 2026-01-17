
export interface HealthMetrics {
  age: number;
  gender: 'male' | 'female';
  systolicBP: number;
  diastolicBP: number;
  totalCholesterol: number;
  hdlCholesterol: number;
  smokingStatus: boolean;
  diabetes: boolean;
  bmi: number;
  weight: number;
  height: number;
}

export interface RiskAssessment {
  riskScore: number; // 10-year risk percentage
  riskCategory: 'Low' | 'Borderline' | 'Intermediate' | 'High';
  heartAge: number;
  idealRisk: number; // For trend comparison
  insights: AIRecommendation[];
  timestamp: string;
}

export interface AIRecommendation {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  category: 'Diet' | 'Exercise' | 'Medical' | 'Lifestyle';
}

export enum AppStep {
  WELCOME = 'welcome',
  PREDICT = 'predict',
  RESULT = 'result',
  REPORT = 'report'
}
