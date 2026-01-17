
import React from 'react';
import { RiskAssessment, HealthMetrics } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface ResultPageProps {
  assessment: RiskAssessment;
  metrics: HealthMetrics;
  onUpdate: () => void;
  onDownload: () => void;
}

const ResultPage: React.FC<ResultPageProps> = ({ assessment, metrics, onUpdate, onDownload }) => {
  const donutData = [
    { name: 'Risk', value: assessment.riskScore, fill: assessment.riskScore > 15 ? '#ef4444' : assessment.riskScore > 7.5 ? '#f59e0b' : '#10b981' },
    { name: 'Safe', value: 100 - assessment.riskScore, fill: '#f3f4f6' }
  ];

  const trendData = [
    { name: 'Current', risk: assessment.riskScore, fill: '#3b82f6' },
    { name: 'Optimal Target', risk: assessment.idealRisk, fill: '#10b981' }
  ];

  const getRiskColor = (cat: string) => {
    switch (cat) {
      case 'High': return 'text-red-600 bg-red-50 border-red-100';
      case 'Intermediate': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'Borderline': return 'text-blue-600 bg-blue-50 border-blue-100';
      default: return 'text-green-600 bg-green-50 border-green-100';
    }
  };

  const riskReduction = ((assessment.riskScore - assessment.idealRisk) / assessment.riskScore * 100).toFixed(0);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-500 pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Core Risk Analysis */}
        <div className="lg:col-span-4 space-y-8">
          {/* Risk Score Card */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col items-center justify-center text-center">
            <h3 className="text-gray-400 font-black uppercase tracking-widest text-[10px] mb-6">10-Year Clinical Assessment</h3>
            
            <div className="relative w-56 h-56 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={95}
                    paddingAngle={0}
                    dataKey="value"
                    startAngle={90}
                    endAngle={450}
                    stroke="none"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-black text-gray-900">{assessment.riskScore.toFixed(1)}%</span>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Total Risk</span>
              </div>
            </div>
            
            <div className={`px-8 py-3 rounded-2xl font-black text-xl border mb-6 shadow-sm ${getRiskColor(assessment.riskCategory)}`}>
              {assessment.riskCategory} Risk
            </div>
            
            <div className="w-full pt-6 border-t border-gray-50 flex justify-between px-2">
              <div className="text-center">
                <div className="text-sm font-black text-gray-900">{assessment.heartAge}y</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase">Heart Age</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-black text-blue-600">+{riskReduction}%</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase">Improvement Potential</div>
              </div>
            </div>
          </div>

          {/* Risk Comparison / Trends */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
            <h3 className="text-gray-900 font-black text-lg mb-6 flex items-center">
              <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              Risk Trends Projections
            </h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} />
                  <Tooltip cursor={{ fill: '#f9fafb' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="risk" radius={[8, 8, 0, 0]} barSize={40}>
                    {trendData.map((entry, index) => (
                      <Cell key={`bar-cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-gray-500 mt-6 leading-relaxed bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <span className="font-bold text-blue-600">Health Opportunity:</span> By optimizing your blood pressure, cholesterol, and lifestyle, you can trend towards a <span className="font-bold text-green-600">{assessment.idealRisk.toFixed(1)}%</span> risk score.
            </p>
          </div>
        </div>

        {/* Right Column: AI Insights & Summary */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100 h-full">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 tracking-tight">Gemini AI Intervention Plan</h3>
                  <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mt-1">Clinically Optimized Insights</p>
                </div>
              </div>
              <button 
                onClick={onUpdate}
                className="px-6 py-2.5 bg-blue-50 text-blue-600 font-bold rounded-xl hover:bg-blue-100 transition-colors flex items-center space-x-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <span>Edit Metrics</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {assessment.insights.map((rec, i) => (
                <div key={i} className="p-8 bg-gray-50/50 rounded-3xl border border-gray-100 hover:border-blue-300 transition-all hover:bg-white hover:shadow-2xl group relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${
                      rec.impact === 'High' ? 'text-red-700 bg-red-100 border-red-200' : 'text-blue-700 bg-blue-100 border-blue-200'
                    }`}>
                      {rec.impact} Priority
                    </span>
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{rec.category}</span>
                  </div>
                  <h4 className="font-black text-gray-900 text-lg mb-3 group-hover:text-blue-600 transition-colors leading-snug">{rec.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed font-medium">{rec.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 bg-blue-900 rounded-[2rem] p-8 text-white shadow-2xl shadow-blue-200">
               <div className="space-y-1">
                <div className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Blood Pressure</div>
                <div className="text-xl font-black">{metrics.systolicBP}/{metrics.diastolicBP} <span className="text-xs font-normal">mmHg</span></div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Cholesterol</div>
                <div className="text-xl font-black">{metrics.totalCholesterol} <span className="text-xs font-normal">mg/dL</span></div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-black text-blue-300 uppercase tracking-widest">BMI Index</div>
                <div className="text-xl font-black">{metrics.bmi.toFixed(1)} <span className="text-xs font-normal">pts</span></div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Smoking</div>
                <div className="text-xl font-black">{metrics.smokingStatus ? 'Active' : 'No'}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-8">
        <button 
          onClick={onDownload}
          className="w-full sm:w-auto px-12 py-5 bg-gray-900 text-white font-black rounded-2xl shadow-2xl hover:bg-black transform transition-all active:scale-95 flex items-center justify-center space-x-3"
        >
          <span>Generate Detailed Clinical Report</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ResultPage;
