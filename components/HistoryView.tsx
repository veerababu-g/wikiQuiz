
import React, { useState } from 'react';
import { QuizData } from '../types';
import QuizDisplay from './QuizDisplay';

interface HistoryViewProps {
  history: QuizData[];
}

const HistoryView: React.FC<HistoryViewProps> = ({ history }) => {
  const [selectedQuiz, setSelectedQuiz] = useState<QuizData | null>(null);

  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="bg-slate-100 p-6 rounded-full mb-4">
          <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900">No History Yet</h3>
        <p className="text-slate-500 mt-2">Generate your first quiz to see it here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {selectedQuiz ? (
        <div className="space-y-6">
          <button 
            onClick={() => setSelectedQuiz(null)}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium transition-all group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to History
          </button>
          <div className="flex justify-between items-center">
            <h2 className="text-3xl font-bold text-slate-900">{selectedQuiz.title}</h2>
          </div>
          <QuizDisplay data={selectedQuiz} />
        </div>
      ) : (
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-2xl font-bold text-slate-800">Past Quizzes</h2>
            <p className="text-slate-500 text-sm">Your previously generated quizzes are stored locally in your browser.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Questions</th>
                  <th className="px-6 py-4">Date Generated</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {history.map((quiz) => (
                  <tr key={quiz.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-slate-900 font-semibold group-hover:text-blue-600 transition-colors">{quiz.title}</span>
                        <span className="text-slate-400 text-xs truncate max-w-xs">{quiz.url}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-full">
                        {quiz.quiz.length} Qs
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(quiz.timestamp).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => setSelectedQuiz(quiz)}
                        className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-slate-800 active:transform active:scale-95 transition-all"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};

export default HistoryView;
