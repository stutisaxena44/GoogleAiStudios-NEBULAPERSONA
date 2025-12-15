import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  message: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center animate-fade-in">
      <div className="glass-panel p-12 rounded-2xl shadow-xl flex flex-col items-center max-w-md w-full">
        <Loader2 className="w-12 h-12 text-indigo-400 animate-spin mb-6" />
        <h2 className="text-2xl font-semibold text-white mb-2">Processing</h2>
        <p className="text-slate-400">{message}</p>
        
        <div className="w-full bg-slate-700 rounded-full h-1.5 mt-8 overflow-hidden">
          <div className="bg-indigo-500 h-1.5 rounded-full animate-progress origin-left w-full"></div>
        </div>
      </div>
      
      <style>{`
        @keyframes progress {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
        .animate-progress {
          animation: progress 2s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};