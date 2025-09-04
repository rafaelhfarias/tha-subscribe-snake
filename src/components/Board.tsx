import { useState, useEffect, useCallback } from "react";
interface Position {
  x: number;
  y: number;
}

const GRID_NUMBER = 20;
const BOARD_SIZE_PIXEL = 800;
const CELL_SIZE = BOARD_SIZE_PIXEL / GRID_NUMBER;
const LOOP_INTERVAL = 200;
const SCORE_INCREMENT = 3;
const MAX_SCORE = 30;
const DIRECTIONS = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const Board = () => {
  const [snakeSegment, setSnakeSegment] = useState<Position[]>([
    { x: 0, y: 0 },
  ]);

  const snakeHead = snakeSegment[snakeSegment.length - 1];
  const [snakeDirection, setSnakeDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [foodPosition, setFoodPosition] = useState<Position>({
    x: 200,
    y: 200,
  });
  const [score, setScore] = useState(0);
  const [nextDirection, setNextDirection] = useState({ x: 1, y: 0 });

  const generateNewFoodPosition = useCallback(() => {
    const foodX = Math.floor(Math.random() * GRID_NUMBER) * CELL_SIZE;
    const foodY = Math.floor(Math.random() * GRID_NUMBER) * CELL_SIZE;
    return { x: foodX, y: foodY };
  }, []);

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
      snakeHead.x >= BOARD_SIZE_PIXEL ||
      snakeHead.y < 0 ||
      snakeHead.y >= BOARD_SIZE_PIXEL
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
        x: prev[prev.length - 1].x + snakeDirection.x * CELL_SIZE,
        y: prev[prev.length - 1].y + snakeDirection.y * CELL_SIZE,
      };
      return [...prev, newHead];
    });
    updateTail();
  }, [snakeDirection, updateTail]);

  const checkGetFood = useCallback(() => {
    if (snakeHead.x === foodPosition.x && snakeHead.y === foodPosition.y) {
      setScore((prev) => prev + SCORE_INCREMENT);
      setNewFoodPosition();
      setSnakeSegment((prev) => [...prev, { ...snakeHead }]);
    }
  }, [snakeHead, foodPosition, setNewFoodPosition]);

  const checkScore = useCallback(() => {
    return score >= MAX_SCORE;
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
    const interval = setInterval(gameEventLoop, LOOP_INTERVAL);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [snakeSegment, snakeDirection, gameEventLoop, handleKeyDown]);

  const Snake = () => {
    return (
      <>
        {snakeSegment.map((segment, index) => (
          <div
            key={index}
            style={{
              width: `${CELL_SIZE}px`,
              height: `${CELL_SIZE}px`,
              backgroundColor: "green",
              position: "absolute",
              transform: `translate(${segment.x}px, ${segment.y}px)`,
              zIndex: 1,
            }}
          />
        ))}
      </>
    );
  };

  const Food = () => {
    return (
      <div
        style={{
          width: `${CELL_SIZE}px`,
          height: `${CELL_SIZE}px`,
          backgroundColor: "blue",
          position: "absolute",
          transform: `translate(${foodPosition.x}px, ${foodPosition.y}px)`,
        }}
      />
    );
  };

  if (gameOver) {
    return <div style={{ color: "red" }}>Game Over</div>;
  }

  return (
    <div>
      <div>Score: {score}</div>
      <div
        style={{
          width: `${BOARD_SIZE_PIXEL}px`,
          height: `${BOARD_SIZE_PIXEL}px`,
          backgroundColor: "black",
          position: "relative",
        }}
      >
        <Snake />
        <Food />
      </div>
    </div>
  );
};

export default Board;
