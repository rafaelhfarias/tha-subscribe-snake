import { memo } from 'react';

interface ProgressBarProps {
  score: number;
  maxScore: number;
}

const ProgressBar = memo(({ score, maxScore }: ProgressBarProps) => {
  const percentage = Math.min((score / maxScore) * 100, 100);
  
  return (
    <div className="w-full max-w-md mb-4">
      <div className="w-full bg-gray-700 rounded-full h-2 shadow-inner">
        <div
          className="bg-green-500 h-2 rounded-full transition-all duration-500 ease-out shadow-sm"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
});

ProgressBar.displayName = 'ProgressBar';

export default ProgressBar;
