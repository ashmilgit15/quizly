
import React, { useState, useCallback } from 'react';
import LandingPage from './components/LandingPage';
import Quiz from './components/Quiz';
import type { Question } from './types';
import { chapter4Questions, chapter5Questions } from './services/quizData';

const App: React.FC = () => {
  const [currentQuiz, setCurrentQuiz] = useState<{title: string, questions: Question[]} | null>(null);

  const startQuiz = useCallback((chapter: number) => {
    if (chapter === 4) {
      setCurrentQuiz({ title: 'Chapter 4: Chemoreception in Organisms', questions: chapter4Questions });
    } else if (chapter === 5) {
      setCurrentQuiz({ title: 'Chapter 5: Immunity and Healthcare', questions: chapter5Questions });
    }
  }, []);

  const goHome = useCallback(() => {
    setCurrentQuiz(null);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-full bg-grid-purple-500/[0.2] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
       <div className="z-10 w-full max-w-4xl mx-auto">
        {currentQuiz ? (
          <Quiz title={currentQuiz.title} questions={currentQuiz.questions} onGoHome={goHome} />
        ) : (
          <LandingPage onStartQuiz={startQuiz} />
        )}
      </div>
    </div>
  );
};

export default App;
