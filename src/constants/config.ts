import type { Direction } from '../types/board';

export const GRID_NUMBER = 20;
export const BOARD_SIZE_PIXEL = 800;
export const CELL_SIZE = BOARD_SIZE_PIXEL / GRID_NUMBER;
export const LOOP_INTERVAL = 200;
export const SCORE_INCREMENT = 3;
export const MAX_SCORE = 30;

// Game configuration object for easier access
export const GAME_CONFIG = {
  gridSize: GRID_NUMBER,
  boardSize: BOARD_SIZE_PIXEL,
  cellSize: CELL_SIZE,
  loopInterval: LOOP_INTERVAL,
  scoreIncrement: SCORE_INCREMENT,
  maxScore: MAX_SCORE,
} as const;

export const DIRECTIONS: Record<string, Direction> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
} as const;

export const COLORS = {
  snake: '#22c55e',
  food: '#3b82f6',
  background: '#000000',
  border: '#374151',
} as const;

export const KEYS = {
  UP: 'ArrowUp',
  DOWN: 'ArrowDown',
  LEFT: 'ArrowLeft',
  RIGHT: 'ArrowRight',
  PAUSE: ' ',
  RESTART: 'r',
} as const;
