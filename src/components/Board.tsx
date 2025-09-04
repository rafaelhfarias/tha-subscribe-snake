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
      <div className="flex flex-col items-center">
        <div className="flex justify-center items-center w-full max-w-md mb-2">
          <div className="text-xl font-semibold text-white">
            Final Score: {gameState.score} / {GAME_CONFIG.maxScore}
          </div>
        </div>
        <div className="w-full max-w-md mb-4">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: `${Math.min((gameState.score / GAME_CONFIG.maxScore) * 100, 100)}%` }}
            />
          </div>
        </div>
        <div className="flex items-center justify-center" style={{ width: `${GAME_CONFIG.boardSize}px`, height: `${GAME_CONFIG.boardSize}px` }}>
          <GameOverScreen 
            isVictory={isVictory}
            score={gameState.score}
            onRestart={resetGame}
          />
        </div>
      </div>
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
