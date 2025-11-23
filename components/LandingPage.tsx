
import React from 'react';

interface LandingPageProps {
  onStartQuiz: (chapter: number) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartQuiz }) => {
  return (
    <div className="text-center flex flex-col items-center justify-center min-h-[80vh]">
      <h1 className="text-7xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600 pb-4">
        Quizly
      </h1>
      <p className="mt-2 text-2xl md:text-3xl text-gray-300">Test Your Biology Knowledge</p>
      <div className="mt-12 space-y-6 md:space-y-0 md:space-x-6 flex flex-col md:flex-row">
        <button
          onClick={() => onStartQuiz(4)}
          className="px-8 py-4 bg-purple-600 text-white font-bold rounded-lg shadow-lg hover:bg-purple-700 transform hover:-translate-y-1 transition-all duration-300 text-xl"
        >
          Chapter 4 Quiz
        </button>
        <button
          onClick={() => onStartQuiz(5)}
          className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:-translate-y-1 transition-all duration-300 text-xl"
        >
          Chapter 5 Quiz
        </button>
      </div>
      <div className="absolute bottom-8 text-gray-500 text-lg">
        Created by <span className="font-caveat text-3xl text-purple-400 tracking-wider">Ashmil</span>
      </div>
    </div>
  );
};

export default LandingPage;
