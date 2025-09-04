import { useState, useEffect, useCallback } from "react";
import {
  GAME_CONFIG,
  DIRECTIONS,
  COLORS,
} from "../constants/config";
import type { Position } from "../types/board";
import Food from "./Food";
import Snake from "./Snake";

const Board = () => {
  const [snakeSegment, setSnakeSegment] = useState<Position[]>([
    { x: 0, y: 0 },
  ]);

  const snakeHead = snakeSegment[snakeSegment.length - 1];
  const [snakeDirection, setSnakeDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [nextDirection, setNextDirection] = useState({ x: 1, y: 0 });

  const generateNewFoodPosition = useCallback(() => {
    const foodX = Math.floor(Math.random() * GAME_CONFIG.gridSize) * GAME_CONFIG.cellSize;
    const foodY = Math.floor(Math.random() * GAME_CONFIG.gridSize) * GAME_CONFIG.cellSize;
    return { x: foodX, y: foodY };
  }, []);

  const [foodPosition, setFoodPosition] = useState<Position>(
    generateNewFoodPosition()
  );

  const setNewFoodPosition = useCallback(() => {
    const newFoodPosition = generateNewFoodPosition();
    if (
      snakeSegment.some(
        (segment) =>
          segment.x === newFoodPosition.x && segment.y === newFoodPosition.y
      )
    ) {
      setNewFoodPosition();
    } else {
      setFoodPosition(newFoodPosition);
    }
  }, [generateNewFoodPosition, snakeSegment]);

  const checkBorderCollision = useCallback(() => {
    if (
      snakeHead.x < 0 ||
      snakeHead.x >= GAME_CONFIG.boardSize ||
      snakeHead.y < 0 ||
      snakeHead.y >= GAME_CONFIG.boardSize
    ) {
      return true;
    }
  }, [snakeHead]);

  const checkItselfCollision = useCallback(() => {
    for (let i = 0; i < snakeSegment.length - 1; i++) {
      if (
        snakeHead.x === snakeSegment[i].x &&
        snakeHead.y === snakeSegment[i].y
      ) {
        return true;
      }
    }
  }, [snakeHead, snakeSegment]);

  const haveCollision = useCallback(() => {
    return checkBorderCollision() || checkItselfCollision();
  }, [checkBorderCollision, checkItselfCollision]);

  const updateTail = useCallback(() => {
    setSnakeSegment((prev) => {
      const newTail = prev.slice(1);
      return newTail;
    });
  }, []);

  const moveSnake = useCallback(() => {
    setSnakeSegment((prev) => {
      const newHead = {
        x: prev[prev.length - 1].x + snakeDirection.x * GAME_CONFIG.cellSize,
        y: prev[prev.length - 1].y + snakeDirection.y * GAME_CONFIG.cellSize,
      };
      return [...prev, newHead];
    });
    updateTail();
  }, [snakeDirection, updateTail]);

  const checkGetFood = useCallback(() => {
    if (snakeHead.x === foodPosition.x && snakeHead.y === foodPosition.y) {
      setScore((prev) => prev + GAME_CONFIG.scoreIncrement);
      setNewFoodPosition();
      setSnakeSegment((prev) => [...prev, { ...snakeHead }]);
    }
  }, [snakeHead, foodPosition, setNewFoodPosition]);

  const checkScore = useCallback(() => {
    return score >= GAME_CONFIG.maxScore;
  }, [score]);

  const isGameOver = useCallback(() => {
    if (haveCollision() || checkScore()) {
      setGameOver(true);
    }
  }, [haveCollision, checkScore]);

  const gameEventLoop = useCallback(() => {
    isGameOver();
    checkGetFood();
    moveSnake();
    setSnakeDirection(nextDirection);
  }, [isGameOver, moveSnake, checkGetFood, nextDirection]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // block snake to turn 180 degrees
      if (
        (event.key === "ArrowUp" && snakeDirection.y !== 0) ||
        (event.key === "ArrowDown" && snakeDirection.y !== 0) ||
        (event.key === "ArrowLeft" && snakeDirection.x !== 0) ||
        (event.key === "ArrowRight" && snakeDirection.x !== 0)
      ) {
        return;
      }
      switch (event.key) {
        case "ArrowUp":
          setNextDirection(DIRECTIONS.UP);
          break;
        case "ArrowDown":
          setNextDirection(DIRECTIONS.DOWN);
          break;
        case "ArrowLeft":
          setNextDirection(DIRECTIONS.LEFT);
          break;
        case "ArrowRight":
          setNextDirection(DIRECTIONS.RIGHT);
          break;
        default:
          break;
      }
    },
    [snakeDirection]
  );

  useEffect(() => {
    const interval = setInterval(gameEventLoop, GAME_CONFIG.loopInterval);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [snakeSegment, snakeDirection, gameEventLoop, handleKeyDown]);

  if (gameOver) {
    return <div style={{ color: "red" }}>Game Over</div>;
  }

  return (
    <div>
      <div>Score: {score}</div>
      <div
        style={{
          width: `${GAME_CONFIG.boardSize}px`,
          height: `${GAME_CONFIG.boardSize}px`,
          backgroundColor: COLORS.background,
          position: "relative",
        }}
      >
        <Snake segments={snakeSegment} />
        <Food position={foodPosition} />
      </div>
    </div>
  );
};

export default Board;
