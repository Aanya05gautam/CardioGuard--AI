
import React, { useState, useEffect } from 'react';
import { HealthMetrics } from '../types';

interface PredictionPageProps {
  onPredict: (data: HealthMetrics) => void;
  initialData: HealthMetrics | null;
  isLoading: boolean;
}

const PredictionPage: React.FC<PredictionPageProps> = ({ onPredict, initialData, isLoading }) => {
  const [formData, setFormData] = useState<HealthMetrics>(initialData || {
    age: 45,
    gender: 'male',
    systolicBP: 120,
    diastolicBP: 80,
    totalCholesterol: 190,
    hdlCholesterol: 50,
    smokingStatus: false,
    diabetes: false,
    weight: 75,
    height: 175,
    bmi: 24.5
  });

  useEffect(() => {
    if (formData.weight && formData.height) {
      const heightInMeters = formData.height / 100;
      const bmi = formData.weight / (heightInMeters * heightInMeters);
      setFormData(prev => ({ ...prev, bmi }));
    }
  }, [formData.weight, formData.height]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : 
               type === 'number' ? parseFloat(value) : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(formData);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="flex items-center space-x-6 mb-4 px-2">
        <div className="bg-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Clinical Assessment</h2>
          <p className="text-slate-400 font-medium">Precision cardiovascular risk modeling based on your biometrics.</p>
        </div>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Biometrics */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-8">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-4">01. Biometric Profile</h3>
            
            <div className="grid grid-cols-2 gap-6">
              <InputGroup label="Age" name="age" value={formData.age} onChange={handleChange} min={20} max={100} />
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Gender</label>
                <select 
                  name="gender" 
                  value={formData.gender} 
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <InputGroup label="Height (cm)" name="height" value={formData.height} onChange={handleChange} />
              <InputGroup label="Weight (kg)" name="weight" value={formData.weight} onChange={handleChange} />
            </div>
            
            <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl text-white flex justify-between items-center shadow-lg shadow-blue-100">
              <div className="space-y-0.5">
                <span className="text-[10px] font-black uppercase tracking-widest opacity-70">Body Mass Index</span>
                <div className="text-sm font-bold opacity-90">Normal Health Range</div>
              </div>
              <div className="text-3xl font-black">{formData.bmi.toFixed(1)}</div>
            </div>
          </div>

          {/* Card 2: Clinical Vitals */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-8">
            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-4">02. Laboratory & Vitals</h3>
            
            <div className="grid grid-cols-2 gap-6">
              <InputGroup label="Systolic BP" name="systolicBP" value={formData.systolicBP} onChange={handleChange} />
              <InputGroup label="Diastolic BP" name="diastolicBP" value={formData.diastolicBP} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <InputGroup label="Total Cholesterol" name="totalCholesterol" value={formData.totalCholesterol} onChange={handleChange} />
              <InputGroup label="HDL Cholesterol" name="hdlCholesterol" value={formData.hdlCholesterol} onChange={handleChange} />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <Checkbox label="Active Smoker" name="smokingStatus" checked={formData.smokingStatus} onChange={handleChange} />
              <Checkbox label="Diabetes History" name="diabetes" checked={formData.diabetes} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-4">
          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full max-w-lg px-12 py-6 bg-slate-900 text-white font-black rounded-[2rem] shadow-2xl hover:bg-blue-600 disabled:bg-slate-200 transform transition-all active:scale-95 flex items-center justify-center space-x-3 text-xl"
          >
            {isLoading ? (
              <div className="flex items-center space-x-3">
                <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Processing Biometrics...</span>
              </div>
            ) : (
              <>
                <span>Generate Risk Analysis</span>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

const InputGroup = ({ label, name, value, onChange, min, max }: any) => (
  <div className="space-y-2">
    <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">{label}</label>
    <input 
      type="number" 
      name={name}
      value={value}
      onChange={onChange}
      min={min} max={max}
      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-bold text-slate-700"
    />
  </div>
);

const Checkbox = ({ label, name, checked, onChange }: any) => (
  <label className="flex items-center p-5 bg-slate-50 rounded-2xl border border-slate-200 cursor-pointer group hover:bg-white hover:border-blue-500 transition-all">
    <input 
      type="checkbox" 
      name={name}
      checked={checked}
      onChange={onChange}
      className="w-5 h-5 rounded text-blue-600 focus:ring-blue-500 border-slate-300 transition-all"
    />
    <span className="ml-4 text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{label}</span>
  </label>
);

export default PredictionPage;
