import { HealthMetrics, AIRecommendation } from "../types";

export const getAIHealthInsights = async (metrics: HealthMetrics, riskScore: number): Promise<AIRecommendation[]> => {
  // We keep the function 'async' so you don't have to change the code in other parts of your app
  const recommendations: AIRecommendation[] = [];

  // 1. Check Blood Pressure
  if (metrics.systolicBP >= 140 || metrics.diastolicBP >= 90) {
    recommendations.push({
      title: "Manage Hypertension",
      description: "Your blood pressure is in the high range. Reduce sodium intake and monitor your readings daily.",
      impact: "High",
      category: "Medical"
    });
  }

  // 2. Check Smoking Status
  if (metrics.smokingStatus) {
    recommendations.push({
      title: "Smoking Cessation",
      description: "Quitting smoking is the single most effective way to reduce your 10-year cardiovascular risk.",
      impact: "High",
      category: "Lifestyle"
    });
  }

  // 3. Check BMI
  if (metrics.bmi >= 25) {
    recommendations.push({
      title: "Weight Management",
      description: `Your BMI is ${metrics.bmi.toFixed(1)}. Aiming for a 5-10% weight reduction can significantly improve heart health.`,
      impact: "Medium",
      category: "Diet"
    });
  } else {
    recommendations.push({
      title: "Maintain Activity Levels",
      description: "Keep up your current activity. Aim for at least 150 minutes of moderate exercise per week.",
      impact: "Medium",
      category: "Exercise"
    });
  }

  // 4. Check Cholesterol
  if (metrics.totalCholesterol > 200 || metrics.hdlCholesterol < 40) {
    recommendations.push({
      title: "Heart-Healthy Diet",
      description: "Focus on increasing soluble fiber (oats, beans) and Omega-3 fatty acids to improve your lipid profile.",
      impact: "High",
      category: "Diet"
    });
  }

  // 5. High Risk Score Logic
  if (riskScore > 10) {
    recommendations.push({
      title: "Doctor Consultation",
      description: `With a risk score of ${riskScore.toFixed(1)}%, you should discuss preventative statin therapy or BP medication with a specialist.`,
      impact: "High",
      category: "Medical"
    });
  }

  // 6. Diabetes Logic
  if (metrics.diabetes) {
    recommendations.push({
      title: "Glucose Monitoring",
      description: "Strict blood sugar control is vital to prevent microvascular damage to the heart.",
      impact: "High",
      category: "Medical"
    });
  }

  // Return the top 4 most relevant recommendations
  return recommendations.slice(0, 4);
};