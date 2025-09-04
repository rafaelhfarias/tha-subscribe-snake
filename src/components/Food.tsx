import { memo } from 'react';
import type { Position } from '../types/board';
import { GAME_CONFIG, COLORS } from '../constants/config';

interface FoodProps {
  position: Position;
}

const Food = memo(({ position }: FoodProps) => {
  return (
    <div
      style={{
        width: `${GAME_CONFIG.cellSize}px`,
        height: `${GAME_CONFIG.cellSize}px`,
        backgroundColor: COLORS.food,
        position: 'absolute',
        transform: `translate(${position.x}px, ${position.y}px)`,
        zIndex: 2,
      }}
    />
  );
});

Food.displayName = 'Food';

export default Food;
