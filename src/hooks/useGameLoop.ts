import { useEffect, useRef } from 'react';
import { GAME_CONFIG } from '../constants/config';

export const useGameLoop = (
  gameLoop: () => void,
  isActive: boolean
) => {
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isActive) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = window.setInterval(gameLoop, GAME_CONFIG.loopInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [gameLoop, isActive]);

  return intervalRef.current;
};
