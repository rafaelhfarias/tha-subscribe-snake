import { useState, useCallback, useRef, useEffect } from 'react';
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
  const [gameState, setGameState] = useState<GameState>(() => {
    const initialFood = generateValidFoodPosition(INITIAL_SNAKE);
    return {
      snake: INITIAL_SNAKE,
      direction: INITIAL_DIRECTION,
      food: initialFood,
      score: 0,
      gameOver: false,
    };
  });

  // Update ref whenever gameState changes
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [isPaused, setIsPaused] = useState(false);
  const nextDirectionRef = useRef<Direction>(INITIAL_DIRECTION);
  const pendingDirectionRef = useRef<Direction | null>(null);
  const gameStateRef = useRef(gameState);

  const generateNewFoodPosition = useCallback((snake: Position[]) => {
    return generateValidFoodPosition(snake);
  }, []);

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
        const newFood = generateNewFoodPosition(newSnake);
        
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
    // Store the pending direction for the next game loop
    pendingDirectionRef.current = newDirection;
  }, []);

  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  const resetGame = useCallback(() => {
    const initialFood = generateNewFoodPosition(INITIAL_SNAKE);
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
    pendingDirectionRef.current = null;
  }, [generateNewFoodPosition]);

  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    const { gameOver } = gameStateRef.current;
    
    if (gameOver) {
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
      updateDirection(newDirection);
    }
  }, [isPaused, updateDirection, resetGame, togglePause]);

  const gameLoop = useCallback(() => {
    const currentGameState = gameStateRef.current;
    if (currentGameState.gameOver || isPaused) return;
    
    // Process pending direction change before moving
    if (pendingDirectionRef.current) {
      const newDirection = pendingDirectionRef.current;
      const currentDirection = currentGameState.direction;
      
      // Only update if it's not a 180-degree turn
      if (!isOppositeDirection(currentDirection, newDirection)) {
        setGameState(prev => ({ ...prev, direction: newDirection }));
      }
      
      // Clear the pending direction
      pendingDirectionRef.current = null;
    }
    
    moveSnake();
  }, [isPaused, moveSnake]);

  // Update game status based on state
  const updateGameStatus = useCallback(() => {
    const currentGameState = gameStateRef.current;
    const newStatus: GameStatus = currentGameState.gameOver 
      ? (currentGameState.score >= GAME_CONFIG.maxScore ? 'won' : 'gameOver')
      : isPaused 
        ? 'paused' 
        : 'playing';
    
    setGameStatus(prev => prev !== newStatus ? newStatus : prev);
  }, [isPaused]);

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
