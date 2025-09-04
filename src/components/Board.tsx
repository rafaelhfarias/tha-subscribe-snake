import { useEffect } from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import { useGameLoop } from '../hooks/useGameLoop';
import { useKeyboard } from '../hooks/useKeyboard';
import { GAME_CONFIG } from '../constants/config';
import ProgressBar from './ProgressBar';
import ScoreDisplay from './ScoreDisplay';
import ControlButtons from './ControlButtons';
import GameBoard from './GameBoard';
import GameOverScreen from './GameOverScreen';

const Board = () => {
  const {
    gameState,
    gameStatus,
    isPaused,
    gameLoop,
    handleKeyPress,
    togglePause,
    resetGame,
    updateGameStatus,
  } = useGameLogic();

  // Set up game loop
  useGameLoop(gameLoop, gameStatus === 'playing');

  // Set up keyboard listeners
  useKeyboard(handleKeyPress);

  // Update game status when state changes
  useEffect(() => {
    updateGameStatus();
  }, [gameState.gameOver, isPaused, gameState.score, updateGameStatus]);

  if (gameStatus === 'gameOver' || gameStatus === 'won') {
    const isVictory = gameStatus === 'won';
    return (
      <GameOverScreen 
        isVictory={isVictory}
        score={gameState.score}
        onRestart={resetGame}
      />
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between items-center w-full max-w-md mb-2">
        <ScoreDisplay score={gameState.score} maxScore={GAME_CONFIG.maxScore} />
        <ControlButtons 
          isPaused={isPaused}
          gameOver={gameState.gameOver}
          onTogglePause={togglePause}
          onReset={resetGame}
        />
      </div>
      <ProgressBar score={gameState.score} maxScore={GAME_CONFIG.maxScore} />
      <GameBoard 
        snake={gameState.snake}
        food={gameState.food}
        isPaused={isPaused}
      />
    </div>
  );
};

export default Board;
