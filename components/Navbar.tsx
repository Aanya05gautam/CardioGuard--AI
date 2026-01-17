
import React from 'react';
import { AppStep } from '../types';

interface NavbarProps {
  onHome: () => void;
  onGoToPredict: () => void;
  onOpenFeedback: () => void;
  currentStep: AppStep;
}

const Navbar: React.FC<NavbarProps> = ({ onHome, onGoToPredict, onOpenFeedback, currentStep }) => {
  const isWelcome = currentStep === AppStep.WELCOME;

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-blue-100 py-4 px-6 flex justify-between items-center transition-all duration-300">
      <div 
        className="flex items-center space-x-3 cursor-pointer group"
        onClick={onHome}
      >
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-2xl group-hover:scale-105 group-active:scale-95 transition-all shadow-lg shadow-blue-100">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </div>
        <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 tracking-tight">
          CardioGuard AI
        </span>
      </div>
      
      <div className="flex items-center space-x-2 md:space-x-4">
        <button 
          onClick={onHome}
          className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            currentStep === AppStep.WELCOME 
            ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
          }`}
        >
          Home
        </button>
        <button 
          onClick={onGoToPredict}
          disabled={isWelcome}
          className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center space-x-2 ${
            isWelcome 
            ? 'opacity-40 cursor-not-allowed text-gray-400 grayscale' 
            : currentStep === AppStep.PREDICT 
              ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
              : 'text-gray-500 hover:bg-blue-50 hover:text-blue-700'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span className="hidden sm:inline">Assessment</span>
        </button>
        
        <div className="w-px h-6 bg-slate-200 hidden sm:block mx-2"></div>
        
        <button 
          onClick={onOpenFeedback}
          className="p-2.5 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-blue-600 transition-all"
          title="Share Feedback"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
