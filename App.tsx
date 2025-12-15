import React, { useState } from 'react';
import { AppState, Question, Answer } from './types';
import { generateQuestions, generateReport } from './services/geminiService';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { QuizScreen } from './components/QuizScreen';
import { ReportScreen } from './components/ReportScreen';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [report, setReport] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const startQuiz = async () => {
    setAppState(AppState.LOADING_QUESTIONS);
    setErrorMsg('');
    try {
      const generatedQuestions = await generateQuestions();
      setQuestions(generatedQuestions);
      setAppState(AppState.QUIZ);
    } catch (error) {
      console.error(error);
      setErrorMsg("Failed to connect to the cosmic network. Please try again.");
      setAppState(AppState.ERROR);
    }
  };

  const handleQuizComplete = async (answers: Answer[]) => {
    setAppState(AppState.ANALYZING);
    setErrorMsg('');
    try {
      const markdownReport = await generateReport(answers);
      setReport(markdownReport);
      setAppState(AppState.REPORT);
    } catch (error) {
      console.error(error);
      setErrorMsg("The stars are cloudy right now. Analysis failed.");
      setAppState(AppState.ERROR);
    }
  };

  const restartApp = () => {
    setAppState(AppState.WELCOME);
    setQuestions([]);
    setReport('');
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {appState === AppState.WELCOME && (
        <WelcomeScreen onStart={startQuiz} />
      )}

      {appState === AppState.LOADING_QUESTIONS && (
        <LoadingScreen message="Consulting the oracle to generate your path..." />
      )}

      {appState === AppState.QUIZ && (
        <QuizScreen questions={questions} onComplete={handleQuizComplete} />
      )}

      {appState === AppState.ANALYZING && (
        <LoadingScreen message="Synthesizing your cosmic archetype..." />
      )}

      {appState === AppState.REPORT && (
        <ReportScreen reportMarkdown={report} onRestart={restartApp} />
      )}

      {appState === AppState.ERROR && (
        <div className="min-h-screen flex items-center justify-center p-6 text-center">
            <div className="glass-panel p-10 rounded-2xl max-w-md border-red-500/30 border">
                <h2 className="text-2xl font-bold text-red-400 mb-4">System Anomaly</h2>
                <p className="text-slate-300 mb-8">{errorMsg}</p>
                <button 
                    onClick={restartApp}
                    className="px-6 py-3 bg-red-900/50 hover:bg-red-900/80 text-red-100 rounded-lg transition-colors border border-red-700"
                >
                    Return to Start
                </button>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;