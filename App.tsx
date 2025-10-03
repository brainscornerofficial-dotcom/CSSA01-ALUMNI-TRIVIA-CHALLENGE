
import React, { useState, useCallback, useEffect } from 'react';
import { GameState, Question, Difficulty } from './types';
import { generateTriviaQuestions } from './services/geminiService';
import WelcomeScreen from './components/WelcomeScreen';
import QuestionCard from './components/QuestionCard';
import ScoreScreen from './components/ScoreScreen';
import LoadingSpinner from './components/LoadingSpinner';
import { GAMEPLAY_MUSIC, SCORE_SCREEN_MUSIC } from './constants';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';

/**
 * Shuffles an array using the Fisher-Yates (aka Knuth) algorithm.
 * @param array The array to shuffle.
 * @returns A new shuffled array.
 */
const shuffleArray = <T,>(array: T[]): T[] => {
  const shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.WELCOME);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { playMusic, stopMusic } = useBackgroundMusic(GAMEPLAY_MUSIC, SCORE_SCREEN_MUSIC, 0.2);

  // Effect to control music based on game state
  useEffect(() => {
    switch (gameState) {
      case GameState.PLAYING:
        playMusic('gameplay');
        break;
      case GameState.FINISHED:
        playMusic('score');
        break;
      case GameState.WELCOME:
      default:
        stopMusic();
        break;
    }
  }, [gameState, playMusic, stopMusic]);

  const startGame = useCallback(async (difficulty: Difficulty) => {
    setLoading(true);
    setError(null);
    try {
      const fetchedQuestions = await generateTriviaQuestions(difficulty);
      if (fetchedQuestions.length === 0) {
        throw new Error("Failed to generate questions. Please try again.");
      }
      
      // Shuffle the answer options for each question
      const questionsWithShuffledOptions = fetchedQuestions.map(question => {
        const correctAnswer = question.options[question.correctAnswerIndex];
        const shuffledOptions = shuffleArray(question.options);
        const newCorrectAnswerIndex = shuffledOptions.indexOf(correctAnswer);
        return {
          ...question,
          options: shuffledOptions,
          correctAnswerIndex: newCorrectAnswerIndex,
        };
      });

      setQuestions(shuffleArray(questionsWithShuffledOptions));
      setGameState(GameState.PLAYING);
      setCurrentQuestionIndex(0);
      setScore(0);
    // FIX: Removed erroneous '=>' from catch block which was causing a major syntax error.
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setGameState(GameState.WELCOME); // Revert to welcome screen on error
    } finally {
      setLoading(false);
    }
  }, []);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 100);
    }

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        setGameState(GameState.FINISHED);
      }
    }, 1500); // Wait 1.5 seconds to show feedback before next question
  }, [currentQuestionIndex, questions.length]);

  const resetGame = useCallback(() => {
    setGameState(GameState.WELCOME);
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
  }, []);

  const renderContent = () => {
    if (loading) {
      return <LoadingSpinner message="Generating your trivia questions..." />;
    }

    switch (gameState) {
      case GameState.PLAYING:
        return questions.length > 0 && (
          <QuestionCard
            key={currentQuestionIndex}
            question={questions[currentQuestionIndex]}
            onAnswer={handleAnswer}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        );
      case GameState.FINISHED:
        return <ScoreScreen score={score} totalQuestions={questions.length} onPlayAgain={resetGame} />;
      case GameState.WELCOME:
      default:
        return <WelcomeScreen onStartGame={startGame} error={error} />;
    }
  };

  return (
    <div className="bg-brand-dark-green min-h-screen text-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;