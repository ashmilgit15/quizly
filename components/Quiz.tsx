
import React, { useState, useCallback } from 'react';
import type { Question } from '../types';
import Results from './Results';

interface QuizProps {
  title: string;
  questions: Question[];
  onGoHome: () => void;
}

const Quiz: React.FC<QuizProps> = ({ title, questions, onGoHome }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = useCallback((answer: string) => {
    if (showFeedback) return;

    const correct = answer === questions[currentQuestionIndex].correctAnswer;
    setSelectedAnswer(answer);
    setShowFeedback(true);
    setIsCorrect(correct);
    if (correct) {
      setScore(prevScore => prevScore + 1);
    }
  }, [currentQuestionIndex, questions, showFeedback]);

  const handleNext = useCallback(() => {
    setShowFeedback(false);
    setSelectedAnswer(null);
    setIsCorrect(false);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prevIndex => prevIndex + 1);
    } else {
      setShowResults(true);
    }
  }, [currentQuestionIndex, questions.length]);
  
  const resetQuiz = useCallback(() => {
      setCurrentQuestionIndex(0);
      setScore(0);
      setSelectedAnswer(null);
      setShowFeedback(false);
      setIsCorrect(false);
      setShowResults(false);
  }, []);

  if (showResults) {
    return <Results score={score} totalQuestions={questions.length} onRestart={resetQuiz} onGoHome={onGoHome} />;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const getButtonClass = (option: string) => {
    if (!showFeedback) {
      return 'bg-gray-800 hover:bg-purple-800/50';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'bg-green-600/80';
    }
    if (option === selectedAnswer && !isCorrect) {
      return 'bg-red-600/80';
    }
    return 'bg-gray-800';
  };

  return (
    <div className="bg-black/30 backdrop-blur-sm border border-purple-500/30 rounded-2xl shadow-2xl p-6 md:p-10 w-full max-w-3xl animate-fade-in">
        <button onClick={onGoHome} className="absolute top-4 left-4 text-purple-400 hover:text-purple-300 transition-colors">
            &larr; Back to Home
        </button>
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-purple-300 mb-2">{title}</h2>
        <div className="flex justify-between items-center text-gray-400 mb-2">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-purple-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div>
        <h3 className="text-lg md:text-xl font-semibold mb-6 h-24">{currentQuestion.question}</h3>
        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={showFeedback}
              className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${getButtonClass(option)} disabled:cursor-not-allowed`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {showFeedback && (
        <div className="mt-6 text-center">
          <p className={`text-xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
            {isCorrect ? 'Correct!' : 'Incorrect!'}
          </p>
          {!isCorrect && <p className="text-gray-300 mt-2">The correct answer is: <span className="font-bold text-green-400">{currentQuestion.correctAnswer}</span></p>}
          <button
            onClick={handleNext}
            className="mt-4 px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 transform hover:-translate-y-1 transition-all duration-300"
          >
            {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Show Results'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
