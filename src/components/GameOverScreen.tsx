import { memo, useCallback } from 'react';

interface GameOverScreenProps {
  isVictory: boolean;
  score: number;
  onRestart: () => void;
}

const GameOverScreen = memo(({ isVictory, score, onRestart }: GameOverScreenProps) => {
  const handleRestart = useCallback(() => {
    onRestart();
  }, [onRestart]);

  return (
    <div className="text-center bg-black bg-opacity-75 rounded-lg p-6">
      <div className={`text-2xl font-bold mb-3 ${isVictory ? 'text-yellow-400' : 'text-red-500'}`}>
        {isVictory ? '🎉 You Won! 🎉' : 'Game Over!'}
      </div>
      <div className="text-lg text-gray-300 mb-4">
        {isVictory ? 'Congratulations!' : 'Final Score:'} {score}
      </div>
      <button 
        onClick={handleRestart}
        className={`px-4 py-2 text-white rounded hover:opacity-90 ${
          isVictory ? 'bg-yellow-600' : 'bg-blue-600'
        }`}
      >
        {isVictory ? 'Play Again' : 'Try Again'}
      </button>
    </div>
  );
});

GameOverScreen.displayName = 'GameOverScreen';

export default GameOverScreen;
