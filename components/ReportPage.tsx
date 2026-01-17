
import React, { useState } from 'react';
import { RiskAssessment, HealthMetrics } from '../types';

interface ReportPageProps {
  assessment: RiskAssessment;
  metrics: HealthMetrics;
  onBack: () => void;
}

const ReportPage: React.FC<ReportPageProps> = ({ assessment, metrics, onBack }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('Cardiovascular Health Risk Certificate');
  const [options, setOptions] = useState({
    includeProfile: true,
    includeVitals: true,
    includeAI: true,
    includeDisclaimer: true
  });

  const handleDownloadPDF = () => {
    setIsModalOpen(true);
  };

  const confirmDownload = () => {
    setIsModalOpen(false);
    const element = document.getElementById('printable-report');
    if (!element) return;

    const opt = {
      margin: 10,
      filename: `${reportTitle.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    // @ts-ignore - html2pdf is loaded via script tag in index.html
    window.html2pdf().set(opt).from(element).save();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500 pb-20 relative">
      {/* Customization Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-8 border border-gray-100 animate-in zoom-in-95 duration-300">
            <h3 className="text-2xl font-black text-gray-900 mb-2">Customize Report</h3>
            <p className="text-gray-500 text-sm mb-6">Personalize your document before generating the PDF.</p>
            
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Report Title</label>
                <input 
                  type="text" 
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-800"
                />
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Include Sections</label>
                <div className="grid grid-cols-1 gap-2">
                  <OptionToggle 
                    label="Patient Profile" 
                    checked={options.includeProfile} 
                    onChange={(val) => setOptions({...options, includeProfile: val})} 
                  />
                  <OptionToggle 
                    label="Clinical Vitals" 
                    checked={options.includeVitals} 
                    onChange={(val) => setOptions({...options, includeVitals: val})} 
                  />
                  <OptionToggle 
                    label="AI Interventions" 
                    checked={options.includeAI} 
                    onChange={(val) => setOptions({...options, includeAI: val})} 
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-8">
              <button 
                onClick={confirmDownload}
                className="w-full py-4 bg-blue-600 text-white font-black rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
              >
                Generate & Save PDF
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-full py-4 bg-gray-50 text-gray-500 font-bold rounded-2xl hover:bg-gray-100 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Report View */}
      <div 
        className="bg-white p-10 md:p-16 rounded-[2.5rem] shadow-2xl border border-gray-100 print:shadow-none print:p-0 print:border-none" 
        id="printable-report"
      >
        {/* Header Section */}
        <div className="flex justify-between items-start border-b-2 border-blue-50 pb-10 mb-10">
          <div>
            <div className="flex items-center space-x-3 text-blue-600 mb-3">
              <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="text-3xl font-black tracking-tight">CardioGuard AI</span>
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">{reportTitle}</h1>
            <p className="text-gray-500 mt-2 font-medium">Ref: {assessment.timestamp.split('T')[0]}-{Math.random().toString(36).substr(2, 4).toUpperCase()}</p>
          </div>
          <div className="text-right bg-blue-50 p-6 rounded-3xl border border-blue-100 min-w-[140px]">
            <div className="text-5xl font-black text-blue-700">{assessment.riskScore.toFixed(1)}%</div>
            <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mt-1">10-Yr Aggregate Risk</div>
          </div>
        </div>

        {/* Profile & Vitals Grid */}
        {(options.includeProfile || options.includeVitals) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {options.includeProfile && (
              <section className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wider mb-6 flex items-center">
                  <span className="w-2 h-6 bg-blue-600 rounded-full mr-3"></span>
                  Patient Profile
                </h2>
                <div className="space-y-4">
                  <DataRow label="Age" value={`${metrics.age} Years`} />
                  <DataRow label="Gender" value={metrics.gender.charAt(0).toUpperCase() + metrics.gender.slice(1)} />
                  <DataRow label="Heart Age (Est.)" value={`${assessment.heartAge} Years`} highlight />
                  <DataRow label="BMI" value={metrics.bmi.toFixed(1)} />
                  <DataRow label="Smoking" value={metrics.smokingStatus ? 'Active' : 'Never/Former'} />
                  <DataRow label="Diabetes" value={metrics.diabetes ? 'Reported' : 'None'} />
                </div>
              </section>
            )}

            {options.includeVitals && (
              <section className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100">
                <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wider mb-6 flex items-center">
                  <span className="w-2 h-6 bg-blue-600 rounded-full mr-3"></span>
                  Vitals & Labs
                </h2>
                <div className="space-y-4">
                  <DataRow label="Systolic BP" value={`${metrics.systolicBP} mmHg`} />
                  <DataRow label="Diastolic BP" value={`${metrics.diastolicBP} mmHg`} />
                  <DataRow label="Total Chol." value={`${metrics.totalCholesterol} mg/dL`} />
                  <DataRow label="HDL Chol." value={`${metrics.hdlCholesterol} mg/dL`} />
                  <DataRow label="CHOL/HDL Ratio" value={(metrics.totalCholesterol / metrics.hdlCholesterol).toFixed(2)} highlight />
                </div>
              </section>
            )}
          </div>
        )}

        {/* AI Recommendations Section */}
        {options.includeAI && (
          <section className="mb-12">
            <h2 className="text-lg font-bold text-gray-800 uppercase tracking-wider mb-6 flex items-center">
              <span className="w-2 h-6 bg-indigo-600 rounded-full mr-3"></span>
              AI-Driven Intervention Strategy
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {assessment.insights.map((insight, idx) => (
                <div key={idx} className="flex space-x-5 p-6 rounded-3xl bg-white border-2 border-gray-100 shadow-sm">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg shadow-inner ${
                    idx === 0 ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-extrabold text-gray-900">{insight.title}</h4>
                      <span className="text-[10px] font-black px-2 py-0.5 rounded bg-blue-50 text-blue-600 uppercase tracking-wider">{insight.category}</span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer Note */}
        {options.includeDisclaimer && (
          <div className="p-8 bg-blue-900 rounded-[2rem] text-blue-100 text-sm">
            <div className="flex items-start space-x-4">
              <div className="p-2 bg-blue-800 rounded-lg">
                <svg className="w-6 h-6 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <strong className="block text-white text-base mb-1">Medical Notice</strong>
                Generated by CardioGuard AI Predictive Engine. This document provides a statistical risk profile based on provided biometric data. It is for informational use and should be presented to a qualified healthcare professional for formal diagnosis.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-4 no-print">
        <button 
          onClick={onBack}
          className="group px-8 py-4 text-gray-600 font-bold hover:text-blue-600 transition-colors flex items-center space-x-3 bg-white rounded-2xl border border-gray-200"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span>Back to Results</span>
        </button>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button 
            onClick={handlePrint}
            className="px-8 py-4 bg-white text-gray-800 border border-gray-200 font-bold rounded-2xl shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print Report</span>
          </button>
          
          <button 
            onClick={handleDownloadPDF}
            className="px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] transform transition-all active:scale-95 flex items-center justify-center space-x-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Download Official PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const OptionToggle = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: (v: boolean) => void }) => (
  <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100">
    <span className="text-sm font-bold text-gray-700">{label}</span>
    <input 
      type="checkbox" 
      checked={checked} 
      onChange={(e) => onChange(e.target.checked)} 
      className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500"
    />
  </label>
);

const DataRow = ({ label, value, highlight }: { label: string, value: string | number, highlight?: boolean }) => (
  <div className="flex justify-between items-center py-2 border-b border-gray-100/50 last:border-0">
    <span className="text-gray-500 font-medium text-sm">{label}</span>
    <span className={`font-bold ${highlight ? 'text-blue-600 text-lg' : 'text-gray-900'}`}>{value}</span>
  </div>
);

export default ReportPage;
