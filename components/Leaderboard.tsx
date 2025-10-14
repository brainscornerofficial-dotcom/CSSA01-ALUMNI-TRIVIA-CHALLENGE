import React from 'react';
import { LeaderboardEntry } from '../types';
import TrophyIcon from './icons/TrophyIcon';

interface LeaderboardProps {
  scores: LeaderboardEntry[];
  title?: string;
}

// Defines distinct visual styles for the top 3 ranks
const getRankClasses = (index: number) => {
  switch (index) {
    case 0: // Gold
      return 'border-yellow-400 bg-yellow-400/20 hover:bg-yellow-400/30 shadow-lg shadow-yellow-500/10';
    case 1: // Silver
      return 'border-slate-300 bg-slate-300/20 hover:bg-slate-300/30';
    case 2: // Bronze
      return 'border-amber-600 bg-amber-600/20 hover:bg-amber-600/30';
    default:
      return 'border-transparent bg-white/5 hover:bg-white/10';
  }
};

// Renders a trophy icon for top 3, otherwise the rank number
const RankDisplay: React.FC<{ rank: number }> = ({ rank }) => {
  const iconClasses = "w-5 h-5 shrink-0";
  switch (rank) {
    case 0:
      return <TrophyIcon className={`${iconClasses} text-yellow-400`} />;
    case 1:
      return <TrophyIcon className={`${iconClasses} text-slate-300`} />;
    case 2:
      return <TrophyIcon className={`${iconClasses} text-amber-600`} />;
    default:
      return <span className="font-mono text-gray-400 w-5 text-center shrink-0">{rank + 1}.</span>;
  }
};


const Leaderboard: React.FC<LeaderboardProps> = ({ scores, title = "Top 5 Scores" }) => {
  return (
    <div className="w-full bg-brand-dark-green/50 rounded-lg p-6">
      <h3 className="text-2xl font-bold text-brand-light-green mb-4 flex items-center justify-center gap-2">
        <TrophyIcon className="w-6 h-6" />
        {title}
      </h3>
      {scores.length > 0 ? (
        <ol className="space-y-3">
          {scores.map((entry, index) => (
            <li 
              key={index} 
              className={`flex items-center text-lg p-3 rounded-lg opacity-0 animate-slide-in-item transition-all duration-300 border-l-4 transform hover:scale-105 ${getRankClasses(index)}`}
              style={{ animationDelay: `${index * 120}ms` }}>
              <div className="flex items-center gap-4 w-full">
                <RankDisplay rank={index} />
                <span className="font-semibold text-white truncate flex-grow">
                  {entry.name}
                </span>
                <span className="font-bold text-brand-light-green ml-auto shrink-0">{entry.score}</span>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-center text-gray-400">No scores yet. Be the first!</p>
      )}
    </div>
  );
};

export default Leaderboard;