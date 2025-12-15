import React, { useState } from 'react';
import { Question, Answer } from '../types';

interface QuizScreenProps {
  questions: Question[];
  onComplete: (answers: Answer[]) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({ questions, onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  
  const currentQuestion = questions[currentIdx];
  const progress = ((currentIdx) / questions.length) * 100;

  const handleMCQSelect = (option: string) => {
    // For better UX, add a small delay so user sees selection
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.text,
      response: option
    };
    
    saveAnswer(newAnswer);
  };

  const saveAnswer = (answer: Answer) => {
    const updatedAnswers = [...answers, answer];
    setAnswers(updatedAnswers);

    if (currentIdx < questions.length - 1) {
      setTimeout(() => {
        setCurrentIdx(prev => prev + 1);
      }, 250); // Slight delay for visual feedback
    } else {
      onComplete(updatedAnswers);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 relative">
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-8 w-full">
          <div className="flex justify-between text-xs text-slate-400 mb-2 font-medium uppercase tracking-wider">
            <span>Question {currentIdx + 1} of {questions.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="glass-panel p-8 md:p-10 rounded-3xl shadow-2xl animate-fade-in min-h-[400px] flex flex-col justify-center border border-white/10">
          <h2 className="text-2xl md:text-3xl font-semibold text-white mb-8 leading-tight">
            {currentQuestion.text}
          </h2>

          {/* Render Options - Assuming MCQ since that is the only type now */}
          {currentQuestion.options && (
            <div className="grid grid-cols-1 gap-4">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMCQSelect(option)}
                  className="group flex items-center justify-between p-5 text-left bg-slate-800/50 hover:bg-indigo-600/20 border border-slate-700 hover:border-indigo-500 rounded-xl transition-all duration-200"
                >
                  <span className="text-lg text-slate-200 group-hover:text-white font-medium">
                    {option}
                  </span>
                  <div className="w-6 h-6 rounded-full border-2 border-slate-600 group-hover:border-indigo-400 flex items-center justify-center opacity-50 group-hover:opacity-100">
                    <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};