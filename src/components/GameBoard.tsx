import { memo } from 'react';
import type { Position } from '../types/board';
import { GAME_CONFIG, COLORS } from '../constants/config';
import Snake from './Snake';
import Food from './Food';

interface GameBoardProps {
  snake: Position[];
  food: Position;
  isPaused: boolean;
}

const GameBoard = memo(({ snake, food, isPaused }: GameBoardProps) => {
  return (
    <div className="relative">
      <div
        className="border-2 border-gray-700 rounded shadow-xl"
        style={{
          width: `${GAME_CONFIG.boardSize}px`,
          height: `${GAME_CONFIG.boardSize}px`,
          backgroundColor: COLORS.background,
          position: "relative",
        }}
      >
        <Snake segments={snake} />
        <Food position={food} />
      </div>
      {isPaused && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 rounded animate-fade-in">
          <div className="text-2xl font-bold text-white animate-pulse">PAUSED</div>
        </div>
      )}
    </div>
  );
});

GameBoard.displayName = 'GameBoard';

export default GameBoard;
