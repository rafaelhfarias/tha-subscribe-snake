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
        className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
      >
        {isPaused ? 'Resume' : 'Pause'}
      </button>
      <button
        onClick={handleReset}
        className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
      >
        Restart
      </button>
    </div>
  );
});

ControlButtons.displayName = 'ControlButtons';

export default ControlButtons;
