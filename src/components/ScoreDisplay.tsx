import { memo } from 'react';
import { GAME_CONFIG } from '../constants/config';

interface ScoreDisplayProps {
  score: number;
  maxScore: number;
}

const ScoreDisplay = memo(({ score, maxScore }: ScoreDisplayProps) => {
  return (
    <div className="text-xl font-semibold text-white">
      Score: {score} / {maxScore}
    </div>
  );
});

ScoreDisplay.displayName = 'ScoreDisplay';

export default ScoreDisplay;
