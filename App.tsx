
import React, { useState, useCallback } from 'react';
import { AppStep, HealthMetrics, RiskAssessment } from './types';
import { calculateASCVDScore } from './services/riskCalculator';
import { getAIHealthInsights } from './services/healthInsights';

// Components
import WelcomePage from './components/WelcomePage';
import PredictionPage from './components/PredictionPage';
import ResultPage from './components/ResultPage';
import ReportPage from './components/ReportPage';
import Navbar from './components/Navbar';
import FeedbackModal from './components/FeedbackModal';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.WELCOME);
  const [metrics, setMetrics] = useState<HealthMetrics | null>(null);
  const [assessment, setAssessment] = useState<RiskAssessment | null>(null);
  const [loading, setLoading] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  const handleStartPrediction = () => {
    setCurrentStep(AppStep.PREDICT);
  };

  const handlePredict = async (data: HealthMetrics) => {
    setLoading(true);
    setMetrics(data);
    
    // 1. Calculate deterministic risk
    const { score, category, heartAge, idealScore } = calculateASCVDScore(data);
    
    // 2. Fetch AI Insights
    const insights = await getAIHealthInsights(data, score);
    
    const result: RiskAssessment = {
      riskScore: score,
      riskCategory: category as any,
      heartAge,
      idealRisk: idealScore,
      insights,
      timestamp: new Date().toISOString()
    };
    
    setAssessment(result);
    setLoading(false);
    setCurrentStep(AppStep.RESULT);
  };

  const handleReset = () => {
    setMetrics(null);
    setAssessment(null);
    setCurrentStep(AppStep.WELCOME);
  };

  const handleGoToReport = () => {
    setCurrentStep(AppStep.REPORT);
  };

  const handleUpdateRisk = () => {
    setCurrentStep(AppStep.PREDICT);
  };

  return (
    <div className="min-h-screen flex flex-col animate-gradient">
      <Navbar 
        onHome={handleReset} 
        currentStep={currentStep} 
        onGoToPredict={() => setCurrentStep(AppStep.PREDICT)} 
        onOpenFeedback={() => setIsFeedbackOpen(true)}
      />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {currentStep === AppStep.WELCOME && (
          <WelcomePage onStart={handleStartPrediction} />
        )}
        
        {currentStep === AppStep.PREDICT && (
          <PredictionPage 
            onPredict={handlePredict} 
            initialData={metrics}
            isLoading={loading}
          />
        )}
        
        {currentStep === AppStep.RESULT && assessment && metrics && (
          <ResultPage 
            assessment={assessment} 
            metrics={metrics}
            onUpdate={handleUpdateRisk}
            onDownload={handleGoToReport}
          />
        )}
        
        {currentStep === AppStep.REPORT && assessment && metrics && (
          <ReportPage 
            assessment={assessment} 
            metrics={metrics}
            onBack={() => setCurrentStep(AppStep.RESULT)}
          />
        )}
      </main>

      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)} 
      />

      <footer className="bg-white/50 backdrop-blur-md border-t border-gray-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          <p>© 2024 CardioGuard AI. For informational purposes only. Consult a medical professional for clinical advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
