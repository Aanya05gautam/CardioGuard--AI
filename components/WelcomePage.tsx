
import React from 'react';

interface WelcomePageProps {
  onStart: () => void;
}

const WelcomePage: React.FC<WelcomePageProps> = ({ onStart }) => {
  return (
    <div className="max-w-7xl mx-auto pt-8 pb-20 px-4">
      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
        <div className="lg:w-1/2 space-y-8 animate-in fade-in slide-in-from-left-10 duration-1000">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-rose-50 rounded-full border border-rose-100">
            <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
            <span className="text-rose-700 text-xs font-black uppercase tracking-widest">Vital Prevention Tool</span>
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-[0.9] tracking-tight">
            Heart Care <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Reimagined.</span>
          </h1>
          
          <p className="text-xl text-slate-500 leading-relaxed max-w-lg font-medium">
            Understand your cardiovascular health with precision. Our clinical assessment tool provides a 10-year risk profile and personalized wellness strategies.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={onStart}
              className="px-10 py-5 bg-slate-900 text-white font-black rounded-3xl shadow-2xl hover:bg-blue-600 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center space-x-3 text-lg"
            >
              <span>Get Your Heart Report</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="px-10 py-5 bg-white text-slate-600 font-bold rounded-3xl border border-slate-200 hover:bg-slate-50 transition-all text-lg">
              Patient Portal
            </button>
          </div>

          <div className="pt-8 flex items-center space-x-6 grayscale opacity-40">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Trusted By</span>
            <div className="h-6 w-24 bg-slate-200 rounded-lg"></div>
            <div className="h-6 w-20 bg-slate-200 rounded-lg"></div>
            <div className="h-6 w-28 bg-slate-200 rounded-lg"></div>
          </div>
        </div>
        
        <div className="lg:w-1/2 relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-indigo-500/20 blur-3xl rounded-[4rem] animate-pulse"></div>
          <div className="relative group overflow-hidden rounded-[3rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-[1px] border-white/50">
            <img 
              src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800&h=1000" 
              alt="Medical professional with tablet" 
              className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
          </div>
        </div>
      </div>

      {/* Simplified Benefits Section */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-10 bg-white rounded-[3rem] border border-slate-100 hover:shadow-xl transition-all group">
          <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">Detailed Profile</h3>
          <p className="text-slate-500 font-medium">Capture comprehensive vitals and clinical history for a complete health overview.</p>
        </div>
        <div className="p-10 bg-white rounded-[3rem] border border-slate-100 hover:shadow-xl transition-all group">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">Personalized Plan</h3>
          <p className="text-slate-500 font-medium">Receive specific, science-backed lifestyle modifications unique to your data.</p>
        </div>
        <div className="p-10 bg-white rounded-[3rem] border border-slate-100 hover:shadow-xl transition-all group">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2">Clinical Reports</h3>
          <p className="text-slate-500 font-medium">Export a professional PDF certificate to share with your primary care physician.</p>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
