export interface Position {
  x: number;
  y: number;
}

export interface Direction {
  x: number;
  y: number;
}

export interface GameState {
  snake: Position[];
  direction: Direction;
  food: Position;
  score: number;
  gameOver: boolean;
}

export type GameStatus = 'playing' | 'paused' | 'gameOver' | 'won';
