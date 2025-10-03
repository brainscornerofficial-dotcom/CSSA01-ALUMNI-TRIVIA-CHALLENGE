
import { LeaderboardEntry } from '../types';

const LEADERBOARD_KEY = 'triviaLeaderboard_v1';
const MAX_LEADERBOARD_ENTRIES = 5;

/**
 * Retrieves the leaderboard from localStorage.
 * @returns An array of LeaderboardEntry objects, sorted by score.
 */
export const getLeaderboard = (): LeaderboardEntry[] => {
  try {
    const savedLeaderboard = localStorage.getItem(LEADERBOARD_KEY);
    if (savedLeaderboard) {
      return JSON.parse(savedLeaderboard);
    }
  } catch (error) {
    console.error('Failed to parse leaderboard from localStorage', error);
  }
  return [];
};

/**
 * Adds a new score entry to the leaderboard.
 * @param newEntry - The new leaderboard entry { name, score }.
 */
export const addScoreToLeaderboard = (newEntry: LeaderboardEntry): void => {
  const leaderboard = getLeaderboard();
  leaderboard.push(newEntry);
  
  // Sort by score descending and then keep the top entries
  const updatedLeaderboard = leaderboard
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_LEADERBOARD_ENTRIES);
  
  try {
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updatedLeaderboard));
  } catch (error) {
    console.error('Failed to save leaderboard to localStorage', error);
  }
};

/**
 * Checks if a score is high enough to make the leaderboard.
 * @param score - The score to check.
 * @returns True if the score qualifies for the leaderboard, false otherwise.
 */
export const isHighScore = (score: number): boolean => {
  if (score === 0) return false;
  const leaderboard = getLeaderboard();
  // If the board isn't full, any score is a high score.
  if (leaderboard.length < MAX_LEADERBOARD_ENTRIES) {
    return true;
  }
  // Check if the new score is greater than the lowest score on the board.
  const lowestScore = leaderboard[leaderboard.length - 1]?.score ?? 0;
  return score > lowestScore;
};
