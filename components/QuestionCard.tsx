// FIX: Corrected the React import statement by removing the erroneous 'a,'.
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Question } from '../types';
import { QUESTION_TIMER_DURATION, CORRECT_SOUND, INCORRECT_SOUND } from '../constants';
import CheckCircleIcon from './icons/CheckCircleIcon';
import XCircleIcon from './icons/XCircleIcon';
import { useSound } from '../hooks/useSound';

interface QuestionCardProps {
  question: Question;
  onAnswer: (isCorrect: boolean) => void;
  questionNumber: number;
  totalQuestions: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, onAnswer, questionNumber, totalQuestions }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIMER_DURATION);
  // FIX: Changed NodeJS.Timeout to number for browser compatibility.
  const timerRef = useRef<number | null>(null);
  
  // Use the custom useSound hook to prepare the sound effects for playback.
  const playCorrectSound = useSound(CORRECT_SOUND);
  const playIncorrectSound = useSound(INCORRECT_SOUND);

  useEffect(() => {
    setTimeLeft(QUESTION_TIMER_DURATION);
    setSelectedAnswer(null);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [question]);

  const handleSelectAnswer = useCallback((index: number | null) => {
    if (selectedAnswer !== null) return;

    if (timerRef.current) clearInterval(timerRef.current);
    
    setSelectedAnswer(index);
    const isCorrect = index === question.correctAnswerIndex;
    
    // Play the corresponding sound based on the answer's correctness.
    if (isCorrect) {
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    onAnswer(isCorrect);
  }, [onAnswer, question.correctAnswerIndex, selectedAnswer, playCorrectSound, playIncorrectSound]);

  useEffect(() => {
    if (timeLeft <= 0) {
      if (timerRef.current) clearInterval(timerRef.current);
      if (selectedAnswer === null) {
        // If time runs out, treat it as an incorrect answer and play the sound.
        handleSelectAnswer(null);
      }
    }
  }, [timeLeft, selectedAnswer, handleSelectAnswer]);
  
  const getButtonClass = (index: number) => {
    if (selectedAnswer === null) {
      return 'bg-white/10 hover:bg-white/20'; // Default state
    }

    const isCorrect = index === question.correctAnswerIndex;
    const isSelected = index === selectedAnswer;

    if (isSelected) {
      return isCorrect 
        ? 'bg-green-500/80 animate-pulse-correct' // Correct selection
        : 'bg-red-500/80 animate-shake'; // Incorrect selection
    }

    // For buttons that were NOT selected, just make them inactive and do not reveal the correct answer.
    return 'bg-white/10 opacity-50 cursor-not-allowed';
  };
  
  const getIcon = (index: number) => {
    if (selectedAnswer === null) return null;

    if (index === selectedAnswer) {
      return selectedAnswer === question.correctAnswerIndex 
        ? <CheckCircleIcon className="w-6 h-6 text-white"/> 
        : <XCircleIcon className="w-6 h-6 text-white"/>;
    }
    
    return null;
  }

  return (
    <div className="bg-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-2xl w-full animate-slide-in">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2 text-gray-300">
          <span>Question {questionNumber}/{totalQuestions}</span>
          <span className="font-semibold text-brand-light-green">Time: {timeLeft}s</span>
        </div>
        <div className="w-full bg-gray-600 rounded-full h-2.5">
          <div 
            className="bg-brand-light-green h-2.5 rounded-full transition-all duration-1000 linear" 
            style={{ width: `${(timeLeft / QUESTION_TIMER_DURATION) * 100}%` }}>
          </div>
        </div>
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">{question.questionText}</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelectAnswer(index)}
            disabled={selectedAnswer !== null}
            className={`p-4 rounded-lg text-left text-lg font-semibold transition-all duration-300 flex justify-between items-center transform hover:scale-105 ${getButtonClass(index)}`}
          >
            <span>{option}</span>
            {getIcon(index)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;