
import { HealthMetrics } from '../types';

/**
 * A simplified version of the ASCVD Risk Estimator (Pooled Cohort Equations)
 * for demonstration purposes. In a real medical app, precise equations 
 * and coefficients for specific ethnicities/cohorts would be used.
 */
export const calculateASCVDScore = (metrics: HealthMetrics): { score: number; category: string; heartAge: number; idealScore: number } => {
  // Base risk calculations helper
  const calculateScore = (m: Partial<HealthMetrics>) => {
    let s = 0;
    const age = m.age ?? 20;
    s += (age - 20) * 0.2;
    if ((m.systolicBP ?? 120) > 140) s += 5;
    if ((m.systolicBP ?? 120) > 120) s += 2;
    const ratio = (m.totalCholesterol ?? 180) / (m.hdlCholesterol ?? 50);
    if (ratio > 5) s += 4;
    else if (ratio > 3.5) s += 2;
    if (m.smokingStatus) s += 8;
    if (m.diabetes) s += 6;
    if ((m.bmi ?? 22) > 30) s += 3;
    else if ((m.bmi ?? 22) > 25) s += 1;
    return Math.min(Math.max(s, 1), 50);
  };

  const score = calculateScore(metrics);
  
  // Calculate "Ideal" score by setting modifiable factors to healthy levels
  const idealScore = calculateScore({
    ...metrics,
    systolicBP: 115,
    smokingStatus: false,
    diabetes: false,
    totalCholesterol: 170,
    hdlCholesterol: 60,
    bmi: 22
  });
  
  let category: 'Low' | 'Borderline' | 'Intermediate' | 'High' = 'Low';
  if (score >= 20) category = 'High';
  else if (score >= 7.5) category = 'Intermediate';
  else if (score >= 5) category = 'Borderline';
  else category = 'Low';

  const heartAge = metrics.age + (score > 5 ? Math.floor(score / 2) : 0);

  return { score, category, heartAge, idealScore };
};
