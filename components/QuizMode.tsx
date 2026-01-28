
import React, { useState } from 'react';
import { QuizData } from '../types';

interface QuizModeProps {
  quiz: QuizData;
  onComplete: () => void;
}

const QuizMode: React.FC<QuizModeProps> = ({ quiz, onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = quiz.quiz[currentIdx];

  const handleAnswerSelect = (answer: string) => {
    if (showResult) return;
    setSelectedAnswer(answer);
  };

  const handleConfirm = () => {
    if (!selectedAnswer) return;
    
    if (selectedAnswer === currentQuestion.answer) {
      setScore(s => s + 1);
    }
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentIdx < quiz.quiz.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const percentage = Math.round((score / quiz.quiz.length) * 100);
    return (
      <div className="bg-white p-12 rounded-3xl shadow-xl border border-slate-200 text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-2">Quiz Complete!</h2>
        <p className="text-slate-500 mb-8">You've finished the quiz on <strong>{quiz.title}</strong>.</p>
        
        <div className="flex justify-center gap-12 mb-10">
          <div>
            <div className="text-4xl font-black text-blue-600">{score} / {quiz.quiz.length}</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Score</div>
          </div>
          <div>
            <div className="text-4xl font-black text-blue-600">{percentage}%</div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Accuracy</div>
          </div>
        </div>

        <button
          onClick={onComplete}
          className="px-10 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg"
        >
          Return to Overview
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-right-8 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-2 w-48 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-blue-600 transition-all duration-500" 
              style={{ width: `${((currentIdx + 1) / quiz.quiz.length) * 100}%` }}
            />
          </div>
          <span className="text-sm font-bold text-slate-400">Question {currentIdx + 1} of {quiz.quiz.length}</span>
        </div>
        <div className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
          Score: {score}
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 min-h-[400px] flex flex-col">
        <h3 className="text-2xl font-bold text-slate-900 mb-8 leading-snug">{currentQuestion.question}</h3>
        
        <div className="space-y-3 flex-1">
          {currentQuestion.options.map((opt, i) => {
            let variant = 'border-slate-100 hover:border-blue-200 hover:bg-blue-50';
            if (selectedAnswer === opt) variant = 'border-blue-500 bg-blue-50 ring-2 ring-blue-100';
            
            if (showResult) {
              if (opt === currentQuestion.answer) variant = 'border-green-500 bg-green-50 ring-2 ring-green-100';
              else if (selectedAnswer === opt) variant = 'border-red-500 bg-red-50 ring-2 ring-red-100 opacity-50';
              else variant = 'border-slate-100 opacity-30';
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswerSelect(opt)}
                disabled={showResult}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all flex items-center group ${variant}`}
              >
                <span className={`w-8 h-8 rounded-xl flex items-center justify-center mr-4 text-xs font-bold transition-all ${
                  selectedAnswer === opt ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-semibold text-slate-700">{opt}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
          {!showResult ? (
            <button
              onClick={handleConfirm}
              disabled={!selectedAnswer}
              className={`px-8 py-3 rounded-xl font-bold transition-all ${
                selectedAnswer 
                ? 'bg-slate-900 text-white hover:bg-slate-800' 
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              Confirm Answer
            </button>
          ) : (
            <div className="flex items-center justify-between w-full">
               <div className="text-sm">
                  <span className={`font-bold ${selectedAnswer === currentQuestion.answer ? 'text-green-600' : 'text-red-600'}`}>
                    {selectedAnswer === currentQuestion.answer ? '✓ Correct!' : '✗ Incorrect'}
                  </span>
                  <p className="text-slate-400 text-xs mt-1 italic max-w-xs">{currentQuestion.explanation}</p>
               </div>
               <button
                onClick={handleNext}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-md shadow-blue-100 flex items-center gap-2"
              >
                {currentIdx < quiz.quiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizMode;
