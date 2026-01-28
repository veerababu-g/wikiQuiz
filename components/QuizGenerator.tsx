
import React, { useState, useMemo } from 'react';
import { generateQuizFromUrl } from '../services/geminiService';
import { QuizData } from '../types';
import QuizDisplay from './QuizDisplay';
import QuizMode from './QuizMode';

interface QuizGeneratorProps {
  onQuizGenerated: (quiz: QuizData) => void;
}

const QuizGenerator: React.FC<QuizGeneratorProps> = ({ onQuizGenerated }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QuizData | null>(null);
  const [isQuizMode, setIsQuizMode] = useState(false);

  // Robust Wikipedia URL validation regex
  // Matches: https://en.wikipedia.org/wiki/Topic, http://wikipedia.org/wiki/Topic, etc.
  const wikipediaRegex = /^https?:\/\/(?:[a-zA-Z0-9-]+\.)?wikipedia\.org\/wiki\/.+$/;

  const isValidUrl = useMemo(() => {
    if (!url) return true; // Don't show error for empty input
    return wikipediaRegex.test(url.trim());
  }, [url]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = url.trim();

    if (!cleanUrl) {
      setError('Please provide a Wikipedia article URL.');
      return;
    }

    if (!wikipediaRegex.test(cleanUrl)) {
      setError('Please provide a valid Wikipedia article URL (e.g., https://en.wikipedia.org/wiki/Alan_Turing).');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setIsQuizMode(false);

    try {
      const quiz = await generateQuizFromUrl(cleanUrl);
      setResult(quiz);
      onQuizGenerated(quiz);
    } catch (err) {
      console.error(err);
      setError('Failed to generate quiz. Please check the URL and your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Create a new Quiz</h2>
        <p className="text-slate-500 mb-6">Enter a Wikipedia URL to automatically generate a quiz based on the article content.</p>
        
        <form onSubmit={handleGenerate} className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg 
                  className={`h-5 w-5 transition-colors ${!isValidUrl && url ? 'text-red-400' : 'text-slate-400'}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="https://en.wikipedia.org/wiki/..."
                className={`block w-full pl-10 pr-3 py-3 border rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all sm:text-sm ${
                  !isValidUrl && url 
                  ? 'border-red-300 focus:ring-red-500 focus:bg-white text-red-900' 
                  : 'border-slate-200 focus:ring-blue-500 focus:bg-white'
                }`}
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !url || !isValidUrl}
              className={`px-8 py-3 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2 ${
                loading || !url || !isValidUrl
                ? 'bg-slate-300 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700 active:transform active:scale-95 shadow-lg shadow-blue-200'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                'Generate Quiz'
              )}
            </button>
          </div>
          {(!isValidUrl && url) && (
            <p className="text-xs text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
              Please enter a valid Wikipedia URL (e.g. https://en.wikipedia.org/wiki/React)
            </p>
          )}
          {error && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-lg animate-in fade-in slide-in-from-top-2">
              <p className="text-sm text-red-600 font-medium flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </p>
            </div>
          )}
        </form>
      </section>

      {result && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">{result.title}</h2>
              <a href={result.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                View Original Article
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsQuizMode(!isQuizMode)}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  isQuizMode 
                  ? 'bg-slate-200 text-slate-700' 
                  : 'bg-green-600 text-white shadow-md shadow-green-100'
                }`}
              >
                {isQuizMode ? 'Exit Quiz Mode' : 'Take Quiz Now'}
              </button>
            </div>
          </div>

          {isQuizMode ? (
            <QuizMode quiz={result} onComplete={() => setIsQuizMode(false)} />
          ) : (
            <QuizDisplay data={result} />
          )}
        </div>
      )}
    </div>
  );
};

export default QuizGenerator;
