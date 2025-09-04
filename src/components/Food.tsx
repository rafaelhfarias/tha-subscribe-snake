import { memo } from 'react';
import type { Position } from '../types/board';
import { GAME_CONFIG, COLORS } from '../constants/config';

interface FoodProps {
  position: Position;
}

const Food = memo(({ position }: FoodProps) => {
  return (
    <div
      className="absolute rounded-full shadow-lg"
      style={{
        width: `${GAME_CONFIG.cellSize}px`,
        height: `${GAME_CONFIG.cellSize}px`,
        backgroundColor: COLORS.food,
        transform: `translate(${position.x}px, ${position.y}px)`,
        zIndex: 2,
        boxShadow: '0 0 8px rgba(59, 130, 246, 0.6)',
      }}
    />
  );
});

Food.displayName = 'Food';

export default Food;
