
export interface Question {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
}

export enum GameState {
  WELCOME,
  PLAYING,
  FINISHED,
}

export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
}

export interface LeaderboardEntry {
  name: string;
  score: number;
}
