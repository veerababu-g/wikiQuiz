
import React, { useState, useEffect } from 'react';
import { QuizData, Tab } from './types';
import QuizGenerator from './components/QuizGenerator';
import HistoryView from './components/HistoryView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('generate');
  const [history, setHistory] = useState<QuizData[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('wiki_quiz_history');
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const addToHistory = (quiz: QuizData) => {
    const updated = [quiz, ...history];
    setHistory(updated);
    localStorage.setItem('wiki_quiz_history', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18 18.246 18.477 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">WikiQuiz AI</h1>
            </div>
            <nav className="flex gap-1">
              <button
                onClick={() => setActiveTab('generate')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeTab === 'generate' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                Generate Quiz
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
                  activeTab === 'history' 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
                }`}
              >
                Past Quizzes
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {activeTab === 'generate' ? (
          <QuizGenerator onQuizGenerated={addToHistory} />
        ) : (
          <HistoryView history={history} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} DeepKlarity Technologies - AI Wiki Quiz Generator</p>
      </footer>
    </div>
  );
};

export default App;
