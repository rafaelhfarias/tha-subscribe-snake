import type { Position, Direction } from '../types/board';
import { GAME_CONFIG } from '../constants/config';

export const isOppositeDirection = (current: Direction, newDirection: Direction): boolean => {
  return (
    (newDirection.x !== 0 && newDirection.x === -current.x) ||
    (newDirection.y !== 0 && newDirection.y === -current.y)
  );
};

export const calculateNewHead = (currentHead: Position, direction: Direction): Position => {
  return {
    x: currentHead.x + direction.x * GAME_CONFIG.cellSize,
    y: currentHead.y + direction.y * GAME_CONFIG.cellSize,
  };
};

export const isPositionEqual = (pos1: Position, pos2: Position): boolean => {
  return pos1.x === pos2.x && pos1.y === pos2.y;
};

export const isPositionInBounds = (position: Position): boolean => {
  return (
    position.x >= 0 &&
    position.x < GAME_CONFIG.boardSize &&
    position.y >= 0 &&
    position.y < GAME_CONFIG.boardSize
  );
};

export const generateRandomPosition = (): Position => {
  const { gridSize, cellSize } = GAME_CONFIG;
  return {
    x: Math.floor(Math.random() * gridSize) * cellSize,
    y: Math.floor(Math.random() * gridSize) * cellSize,
  };
};

export const generateValidFoodPosition = (snake: Position[]): Position => {
  let newPosition: Position;
  do {
    newPosition = generateRandomPosition();
  } while (snake.some(segment => isPositionEqual(segment, newPosition)));
  
  return newPosition;
};
