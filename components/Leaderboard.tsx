import React from 'react';
import { LeaderboardEntry } from '../types';
import TrophyIcon from './icons/TrophyIcon';

interface LeaderboardProps {
  scores: LeaderboardEntry[];
  title?: string;
}

const getRankClasses = (index: number) => {
  switch (index) {
    case 0:
      return 'border-l-4 border-yellow-400 bg-yellow-400/10 hover:bg-yellow-400/20';
    case 1:
      return 'border-l-4 border-slate-300 bg-slate-300/10 hover:bg-slate-300/20';
    case 2:
      return 'border-l-4 border-orange-400 bg-orange-400/10 hover:bg-orange-400/20';
    default:
      return 'border-l-4 border-brand-light-green/50 bg-white/5 hover:bg-white/10';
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
        <ol className="space-y-2">
          {scores.map((entry, index) => (
            <li 
              key={index} 
              className={`flex justify-between items-center text-lg p-2 pl-4 rounded-md opacity-0 animate-slide-in-item transition-colors duration-200 ${getRankClasses(index)}`}
              style={{ animationDelay: `${index * 120}ms` }}>
              <span className="font-semibold text-white truncate pr-2">
                {index + 1}. {entry.name}
              </span>
              <span className="font-bold text-brand-light-green">{entry.score}</span>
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