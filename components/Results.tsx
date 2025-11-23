
import React from 'react';

interface ResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
  onGoHome: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, totalQuestions, onRestart, onGoHome }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getFeedback = () => {
    if (percentage === 100) return "Perfect Score! You're a Biology master!";
    if (percentage >= 80) return "Excellent! You know your stuff.";
    if (percentage >= 60) return "Good job! A solid performance.";
    if (percentage >= 40) return "Not bad! Keep studying to improve.";
    return "Time to hit the books! Keep practicing.";
  };

  return (
    <div className="text-center bg-black/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl shadow-2xl p-8 md:p-12 w-full max-w-2xl animate-fade-in">
      <h2 className="text-4xl font-bold text-purple-300 mb-4">Quiz Complete!</h2>
      <p className="text-xl text-gray-300 mb-6">Your final score is:</p>
      <div className="my-8">
        <p className="text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
          {score} <span className="text-4xl text-gray-400">/ {totalQuestions}</span>
        </p>
        <p className="text-3xl font-bold text-indigo-400 mt-2">{percentage}%</p>
      </div>
      <p className="text-lg text-gray-200 italic mb-10">{getFeedback()}</p>
      <div className="flex flex-col md:flex-row justify-center gap-4">
        <button
          onClick={onRestart}
          className="px-8 py-3 bg-purple-600 text-white font-bold rounded-lg shadow-lg hover:bg-purple-700 transform hover:-translate-y-1 transition-all duration-300"
        >
          Try Again
        </button>
        <button
          onClick={onGoHome}
          className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:-translate-y-1 transition-all duration-300"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Results;
