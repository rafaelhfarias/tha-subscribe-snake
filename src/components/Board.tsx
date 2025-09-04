import { useEffect } from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import { useGameLoop } from '../hooks/useGameLoop';
import { useKeyboard } from '../hooks/useKeyboard';
import { GAME_CONFIG, COLORS } from '../constants/config';
import Food from './Food';
import Snake from './Snake';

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
      <div className="text-center">
        <div className={`text-2xl font-bold mb-4 ${isVictory ? 'text-yellow-400' : 'text-red-500'}`}>
          {isVictory ? '🎉 You Won! 🎉' : 'Game Over!'}
        </div>
        <div className="text-lg text-gray-300 mb-4">
          {isVictory ? 'Congratulations!' : 'Final Score:'} {gameState.score}
        </div>
        <button 
          onClick={resetGame}
          className={`px-4 py-2 text-white rounded hover:opacity-90 ${
            isVictory ? 'bg-yellow-600' : 'bg-blue-600'
          }`}
        >
          {isVictory ? 'Play Again' : 'Try Again'}
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between items-center w-full max-w-md mb-2">
        <div className="text-xl font-semibold text-white">
          Score: {gameState.score} / {GAME_CONFIG.maxScore}
        </div>
        <div className="flex gap-2">
          <button
            onClick={togglePause}
            disabled={gameState.gameOver}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          <button
            onClick={resetGame}
            className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
          >
            Restart
          </button>
        </div>
      </div>
      <div className="w-full max-w-md mb-4">
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className="bg-green-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${Math.min((gameState.score / GAME_CONFIG.maxScore) * 100, 100)}%` }}
          />
        </div>
      </div>
      <div className="relative">
        <div
          className="border-2 border-gray-700 rounded"
          style={{
            width: `${GAME_CONFIG.boardSize}px`,
            height: `${GAME_CONFIG.boardSize}px`,
            backgroundColor: COLORS.background,
            position: "relative",
          }}
        >
          <Snake segments={gameState.snake} />
          <Food position={gameState.food} />
        </div>
        {isPaused && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded">
            <div className="text-2xl font-bold text-white">PAUSED</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Board;
