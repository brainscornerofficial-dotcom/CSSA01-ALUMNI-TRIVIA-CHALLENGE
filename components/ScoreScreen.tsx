import React, { useState, useEffect } from 'react';
import { getLeaderboard, isHighScore, addScoreToLeaderboard } from '../services/leaderboardService';
import { LeaderboardEntry } from '../types';
import Leaderboard from './Leaderboard';
import StarIcon from './icons/StarIcon';
import Confetti from './Confetti';
import ShareIcon from './icons/ShareIcon';

interface ScoreScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

const ScoreScreen: React.FC<ScoreScreenProps> = ({ score, totalQuestions, onPlayAgain }) => {
  const [displayedScore, setDisplayedScore] = useState(0);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isNewHighScore, setIsNewHighScore] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [highScoreSubmitted, setHighScoreSubmitted] = useState(false);

  // Check if Web Share API is supported
  const isShareSupported = typeof navigator.share === 'function';

  const percentage = totalQuestions > 0 ? Math.round((score / (totalQuestions * 100)) * 100) : 0;
  const isPerfectScore = percentage === 100;

  // Check for high score and load leaderboard on mount
  useEffect(() => {
    setLeaderboard(getLeaderboard());
    if (isHighScore(score)) {
      setIsNewHighScore(true);
    }
  }, [score]);
  
  // Animate score count-up
  useEffect(() => {
    let animationFrameId: number;
    const DURATION = 1500; // ms
    let startTime: number;

    const animate = (timestamp: number) => {
        if (startTime === undefined) {
            startTime = timestamp;
        }
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / DURATION, 1);
        const currentAnimatedScore = Math.floor(progress * score);
        setDisplayedScore(currentAnimatedScore);
        if (elapsed < DURATION) {
            animationFrameId = requestAnimationFrame(animate);
        } else {
            setDisplayedScore(score);
        }
    };
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [score]);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim()) {
      addScoreToLeaderboard({ name: playerName.trim(), score });
      setHighScoreSubmitted(true);
      setLeaderboard(getLeaderboard()); // Refresh leaderboard with new score
    }
  };
  
  const handleShare = async () => {
    if (!isShareSupported) return;

    const shareData = {
      title: 'CSSA01 Alumni Trivia Challenge',
      text: `I just scored ${score} points in the CSSA01 Alumni Trivia Challenge! Can you beat me?`,
      url: window.location.href,
    };
    try {
      await navigator.share(shareData);
    } catch (err) {
      console.error('Error sharing score:', err);
    }
  };

  const getMessage = () => {
    if (isPerfectScore) return "PERFECT SCORE! Legendary!";
    if (percentage >= 90) return "Legendary Alumnus!";
    if (percentage >= 70) return "Honor Roll!";
    if (percentage >= 50) return "Solid Memory!";
    return "Time for a Yearbook Refresh!";
  };

  return (
    <div className="text-center animate-fade-in bg-white/10 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-lg">
      {isPerfectScore && <Confetti />}
      <div className="text-brand-light-green flex justify-center gap-2 mb-4">
        <StarIcon className="w-10 h-10" />
        <StarIcon className="w-10 h-10 transform scale-125" />
        <StarIcon className="w-10 h-10" />
      </div>
      <h1 className="text-4xl font-bold text-white mb-2">Quiz Complete!</h1>
      <p className="text-2xl text-brand-light-green font-semibold mb-6">{getMessage()}</p>
      
      <div className="bg-brand-dark-green/50 rounded-lg p-6 mb-8">
        <p className="text-lg text-gray-300">Your Score</p>
        <p className="text-6xl font-extrabold text-white my-2">{displayedScore}</p>
      </div>
      
      {isNewHighScore && !highScoreSubmitted && (
        <div className="my-8 p-6 bg-brand-dark-green/30 rounded-lg animate-fade-in ring-2 ring-brand-light-green shadow-lg">
            <form onSubmit={handleNameSubmit}>
              <h3 className="text-2xl font-bold text-brand-light-green mb-3 animate-pulse-glow">New High Score!</h3>
              <p className="text-gray-200 mb-4">Enter your name to join the leaderboard:</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="Enter Your Name"
                  maxLength={15}
                  className="flex-grow bg-white/20 border-2 border-brand-light-green/50 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light-green transition-all text-center sm:text-left"
                  required
                />
                <button
                  type="submit"
                  className="bg-brand-light-green text-brand-dark-green font-bold py-3 px-6 rounded-lg hover:bg-green-400 transition-all duration-300 transform hover:scale-105"
                >
                  Save Score
                </button>
              </div>
            </form>
        </div>
      )}

      <div className="mb-8">
        <Leaderboard scores={leaderboard} />
      </div>

      {(!isNewHighScore || highScoreSubmitted) && (
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-4">
            <button
              onClick={onPlayAgain}
              className="w-full sm:w-auto bg-brand-light-green text-brand-dark-green font-bold py-3 px-8 rounded-full text-lg hover:bg-green-400 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Play Again
            </button>
            {isShareSupported && (
              <button
                onClick={handleShare}
                className="w-full sm:w-auto bg-transparent text-brand-light-green font-bold py-3 px-8 rounded-full text-lg hover:bg-brand-light-green/20 transition-all duration-300 transform hover:scale-105 shadow-lg ring-2 ring-inset ring-brand-light-green flex items-center justify-center gap-2"
                aria-label="Share your score"
              >
                <ShareIcon className="w-6 h-6" />
                Share Score
              </button>
            )}
        </div>
      )}
    </div>
  );
};

export default ScoreScreen;