import React, { useState, useEffect } from 'react';
import { Difficulty, LeaderboardEntry } from '../types';
import AlumniLogo from './icons/AlumniLogo';
import { getLeaderboard } from '../services/leaderboardService';
import TrophyIcon from './icons/TrophyIcon';
import HowToPlayModal from './HowToPlayModal';
import QuestionMarkCircleIcon from './icons/QuestionMarkCircleIcon';

interface WelcomeScreenProps {
  onStartGame: (difficulty: Difficulty) => void;
  error: string | null;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartGame, error }) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showRules, setShowRules] = useState(false);

  useEffect(() => {
    // Load the leaderboard when the component mounts
    setLeaderboard(getLeaderboard());
  }, []);


  return (
    <>
      {showRules && <HowToPlayModal onClose={() => setShowRules(false)} />}
      <div className="text-center animate-fade-in bg-white/10 backdrop-blur-sm p-8 rounded-2xl shadow-2xl">
        <AlumniLogo className="w-28 h-28 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-white mb-2">CSSA01 ALUMNI</h1>
        <h2 className="text-5xl font-extrabold text-brand-light-green mb-6">TRIVIA CHALLENGE</h2>

        {leaderboard.length > 0 && (
          <div className="mb-8 text-center bg-brand-dark-green/30 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-white flex items-center justify-center gap-2">
                  <TrophyIcon className="w-6 h-6 text-yellow-400"/>
                  Current High Score
              </h3>
              <p className="text-2xl font-bold text-brand-light-green">
                  {leaderboard[0].name} - {leaderboard[0].score}
              </p>
          </div>
        )}

        <p className="text-lg text-gray-200 mb-8 max-w-md mx-auto">
          Think you remember everything about the good old days? Let's put your memory to the test!
        </p>
        
        <div className="mt-8">
          <p className="text-gray-300 font-semibold mb-4 text-lg">Choose your challenge:</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => onStartGame(Difficulty.EASY)}
              className="bg-brand-light-green text-brand-dark-green font-bold py-3 px-8 rounded-full text-lg hover:bg-green-400 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Easy
            </button>
            <button
              onClick={() => onStartGame(Difficulty.MEDIUM)}
              className="bg-green-600 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Medium
            </button>
            <button
              onClick={() => onStartGame(Difficulty.HARD)}
              className="bg-brand-dark-green text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 shadow-lg ring-1 ring-inset ring-brand-light-green"
            >
              Hard
            </button>
          </div>
        </div>
        
        {error && <p className="text-red-400 mt-6 animate-fade-in">{error}</p>}

        <div className="mt-10 text-center">
          <button
            onClick={() => setShowRules(true)}
            className="text-brand-light-green font-semibold hover:text-white transition-colors duration-300 flex items-center justify-center gap-2 mx-auto"
            aria-label="Show game rules"
          >
            <QuestionMarkCircleIcon className="w-6 h-6" />
            How to Play
          </button>
        </div>
      </div>
    </>
  );
};

export default WelcomeScreen;