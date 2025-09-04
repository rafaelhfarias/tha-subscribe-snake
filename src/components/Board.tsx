import { useState, useEffect, useCallback } from "react";

const GRID_NUMBER = 20;
const BOARD_SIZE_PIXEL = 800;
const CELL_SIZE = BOARD_SIZE_PIXEL / GRID_NUMBER;

const Board = () => {
  const [snakePosition, setSnakePosition] = useState({ x: 0, y: 0 });
  const [snakeDirection, setSnakeDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);

  const checkCollision = useCallback(() => {
    if (
      snakePosition.x < 0 ||
      snakePosition.x >= BOARD_SIZE_PIXEL ||
      snakePosition.y < 0 ||
      snakePosition.y >= BOARD_SIZE_PIXEL
    ) {
      setGameOver(true);
    }
  }, [snakePosition]);

  const gameEventLoop = useCallback(() => {
    checkCollision();
    setSnakePosition((prev) => ({
      x: prev.x + snakeDirection.x * CELL_SIZE,
      y: prev.y + snakeDirection.y * CELL_SIZE,
    }));
  }, [snakeDirection, checkCollision]);

  useEffect(() => {
    const interval = setInterval(gameEventLoop, 300);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearInterval(interval);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [snakePosition, snakeDirection, gameEventLoop]);

  const handleKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case "ArrowUp":
        setSnakeDirection({ x: 0, y: -1 });
        break;
      case "ArrowDown":
        setSnakeDirection({ x: 0, y: 1 });
        break;
      case "ArrowLeft":
        setSnakeDirection({ x: -1, y: 0 });
        break;
      case "ArrowRight":
        setSnakeDirection({ x: 1, y: 0 });
        break;
      default:
        break;
    }
  };

  const Snake = () => {
    return (
      <div
        style={{
          width: `${CELL_SIZE}px`,
          height: `${CELL_SIZE}px`,
          backgroundColor: "green",
          position: "absolute",
          transform: `translate(${snakePosition.x}px, ${snakePosition.y}px)`,
        }}
      />
    );
  };

  if (gameOver) {
    return <div style={{ color: "red" }}>Game Over</div>;
  }

  return (
    <div>
      <div
        style={{
          width: `${BOARD_SIZE_PIXEL}px`,
          height: `${BOARD_SIZE_PIXEL}px`,
          backgroundColor: "black",
          position: "relative",
        }}
      >
        <Snake />
      </div>
    </div>
  );
};

export default Board;
