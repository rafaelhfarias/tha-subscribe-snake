import { useState, useCallback, useRef } from 'react';
import type { Position, Direction, GameState, GameStatus } from '../types/board';
import { GAME_CONFIG, DIRECTIONS, KEYS } from '../constants/config';
import { 
  isOppositeDirection, 
  calculateNewHead, 
  isPositionEqual, 
  isPositionInBounds, 
  generateValidFoodPosition 
} from '../utils/gameUtils';

const INITIAL_SNAKE: Position[] = [{ x: 0, y: 0 }];
const INITIAL_DIRECTION: Direction = { x: 1, y: 0 };

export const useGameLogic = () => {
  const [gameState, setGameState] = useState<GameState>({
    snake: INITIAL_SNAKE,
    direction: INITIAL_DIRECTION,
    food: { x: 0, y: 0 },
    score: 0,
    gameOver: false,
  });

  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [isPaused, setIsPaused] = useState(false);
  const nextDirectionRef = useRef<Direction>(INITIAL_DIRECTION);

  const generateNewFoodPosition = useCallback(() => {
    return generateValidFoodPosition(gameState.snake);
  }, [gameState.snake]);

  const checkCollision = useCallback((head: Position, snake: Position[]): boolean => {
    // Border collision
    if (!isPositionInBounds(head)) {
      return true;
    }
    
    // Self collision (excluding the head itself)
    return snake.slice(0, -1).some(segment => isPositionEqual(segment, head));
  }, []);

  const moveSnake = useCallback(() => {
    setGameState(prev => {
      const currentHead = prev.snake[prev.snake.length - 1];
      const newHead = calculateNewHead(currentHead, prev.direction);

      // Check collision
      if (checkCollision(newHead, prev.snake)) {
        return { ...prev, gameOver: true };
      }

      const newSnake = [...prev.snake, newHead];
      
      // Check if food is eaten
      if (isPositionEqual(newHead, prev.food)) {
        const newScore = prev.score + GAME_CONFIG.scoreIncrement;
        const newFood = generateValidFoodPosition(newSnake);
        
        // Check if game is won
        if (newScore >= GAME_CONFIG.maxScore) {
          return { ...prev, snake: newSnake, score: newScore, food: newFood, gameOver: true };
        }
        
        return { ...prev, snake: newSnake, score: newScore, food: newFood };
      }

      // Remove tail if no food was eaten
      return { ...prev, snake: newSnake.slice(1) };
    });
  }, [checkCollision]);

  const updateDirection = useCallback((newDirection: Direction) => {
    setGameState(prev => {
      // Prevent 180-degree turns
      if (isOppositeDirection(prev.direction, newDirection)) {
        return prev;
      }
      
      return { ...prev, direction: newDirection };
    });
  }, []);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    if (gameState.gameOver) {
      if (event.key.toLowerCase() === KEYS.RESTART) {
        resetGame();
      }
      return;
    }

    if (event.key === KEYS.PAUSE) {
      event.preventDefault();
      togglePause();
      return;
    }

    if (isPaused) return;

    let newDirection: Direction | null = null;

    switch (event.key) {
      case KEYS.UP:
        newDirection = DIRECTIONS.UP;
        break;
      case KEYS.DOWN:
        newDirection = DIRECTIONS.DOWN;
        break;
      case KEYS.LEFT:
        newDirection = DIRECTIONS.LEFT;
        break;
      case KEYS.RIGHT:
        newDirection = DIRECTIONS.RIGHT;
        break;
      default:
        return;
    }

    if (newDirection) {
      nextDirectionRef.current = newDirection;
      updateDirection(newDirection);
    }
  }, [gameState.gameOver, isPaused, updateDirection]);

  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  const resetGame = useCallback(() => {
    const initialFood = generateValidFoodPosition(INITIAL_SNAKE);
    setGameState({
      snake: INITIAL_SNAKE,
      direction: INITIAL_DIRECTION,
      food: initialFood,
      score: 0,
      gameOver: false,
    });
    setGameStatus('playing');
    setIsPaused(false);
    nextDirectionRef.current = INITIAL_DIRECTION;
  }, []);

  const gameLoop = useCallback(() => {
    if (gameState.gameOver || isPaused) return;
    
    moveSnake();
  }, [gameState.gameOver, isPaused, moveSnake]);

  // Update game status based on state
  const updateGameStatus = useCallback(() => {
    if (gameState.gameOver) {
      setGameStatus(gameState.score >= GAME_CONFIG.maxScore ? 'won' : 'gameOver');
    } else if (isPaused) {
      setGameStatus('paused');
    } else {
      setGameStatus('playing');
    }
  }, [gameState.gameOver, isPaused, gameState.score]);

  return {
    gameState,
    gameStatus,
    isPaused,
    gameLoop,
    handleKeyPress,
    togglePause,
    resetGame,
    updateGameStatus,
  };
};
