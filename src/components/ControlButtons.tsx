import { memo, useCallback } from 'react';

interface ControlButtonsProps {
  isPaused: boolean;
  gameOver: boolean;
  onTogglePause: () => void;
  onReset: () => void;
}

const ControlButtons = memo(({ 
  isPaused, 
  gameOver, 
  onTogglePause, 
  onReset 
}: ControlButtonsProps) => {
  const handleTogglePause = useCallback(() => {
    onTogglePause();
  }, [onTogglePause]);

  const handleReset = useCallback(() => {
    onReset();
  }, [onReset]);

  return (
    <div className="flex gap-2">
      <button
        onClick={handleTogglePause}
        disabled={gameOver}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium shadow-sm hover:shadow-md transition-colors duration-200"
      >
        {isPaused ? 'Resume' : 'Pause'}
      </button>
      <button
        onClick={handleReset}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 text-sm font-medium shadow-sm hover:shadow-md transition-colors duration-200"
      >
        Restart
      </button>
    </div>
  );
});

ControlButtons.displayName = 'ControlButtons';

export default ControlButtons;
