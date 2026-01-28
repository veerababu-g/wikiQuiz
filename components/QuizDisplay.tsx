
import React from 'react';
import { QuizData, Difficulty } from '../types';

interface QuizDisplayProps {
  data: QuizData;
}

const QuizDisplay: React.FC<QuizDisplayProps> = ({ data }) => {
  const getDifficultyColor = (diff: Difficulty) => {
    switch (diff) {
      case Difficulty.EASY: return 'bg-green-100 text-green-700';
      case Difficulty.MEDIUM: return 'bg-yellow-100 text-yellow-700';
      case Difficulty.HARD: return 'bg-red-100 text-red-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column: Summary and Entities */}
      <div className="lg:col-span-1 space-y-6">
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">Article Summary</h3>
          <p className="text-slate-600 text-sm leading-relaxed">{data.summary}</p>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Key Entities</h3>
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">People</span>
              <div className="flex flex-wrap gap-2">
                {data.key_entities.people.map((p, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded border border-slate-100">{p}</span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Organizations</span>
              <div className="flex flex-wrap gap-2">
                {data.key_entities.organizations.map((o, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded border border-slate-100">{o}</span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Locations</span>
              <div className="flex flex-wrap gap-2">
                {data.key_entities.locations.map((l, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded border border-slate-100">{l}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-3 border-b pb-2">Related Topics</h3>
          <ul className="space-y-2">
            {data.related_topics.map((topic, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-blue-600 hover:underline cursor-pointer">
                <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                  <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                </svg>
                {topic}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Right Column: Quiz Questions */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900">Quiz Questions</h3>
          <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">
            {data.quiz.length} Questions
          </span>
        </div>

        <div className="space-y-4">
          {data.quiz.map((q, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-blue-200 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <span className="text-blue-600 font-bold text-lg">Q{idx + 1}.</span>
                <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded ${getDifficultyColor(q.difficulty)}`}>
                  {q.difficulty}
                </span>
              </div>
              <h4 className="text-slate-800 font-semibold mb-6 text-lg leading-snug">{q.question}</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                {q.options.map((opt, i) => (
                  <div 
                    key={i} 
                    className={`p-4 rounded-xl text-sm font-medium border ${
                      opt === q.answer 
                      ? 'bg-green-50 border-green-200 text-green-700 ring-1 ring-green-100' 
                      : 'bg-slate-50 border-slate-100 text-slate-600'
                    }`}
                  >
                    <span className="inline-block w-6 h-6 rounded-full bg-white border border-inherit text-center leading-5 mr-3 text-xs font-bold uppercase">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {opt}
                  </div>
                ))}
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border-l-4 border-blue-500">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Explanation</h5>
                <p className="text-slate-600 text-sm italic">{q.explanation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizDisplay;
