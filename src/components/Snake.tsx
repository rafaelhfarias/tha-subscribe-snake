import { memo } from 'react';
import type { Position } from '../types/board';
import { GAME_CONFIG, COLORS } from '../constants/config';

interface SnakeProps {
  segments: Position[];
}

const Snake = memo(({ segments }: SnakeProps) => {
  return (
    <>
      {segments.map((segment, index) => (
        <div
          key={`${segment.x}-${segment.y}-${index}`}
          style={{
            width: `${GAME_CONFIG.cellSize}px`,
            height: `${GAME_CONFIG.cellSize}px`,
            backgroundColor: COLORS.snake,
            position: 'absolute',
            transform: `translate(${segment.x}px, ${segment.y}px)`,
            zIndex: 1,
          }}
        />
      ))}
    </>
  );
});

Snake.displayName = 'Snake';

export default Snake;
