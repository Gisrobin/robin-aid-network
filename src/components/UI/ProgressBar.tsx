import React from 'react';

interface ProgressBarProps {
  current: number;
  goal: number;
  className?: string;
  showLabel?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ 
  current, 
  goal, 
  className = '', 
  showLabel = true 
}) => {
  const percentage = Math.min((current / goal) * 100, 100);
  const remaining = Math.max(goal - current, 0);

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-600">
            {formatCurrency(current)} raised
          </span>
          <span className="text-sm text-gray-600">
            Goal: {formatCurrency(goal)}
          </span>
        </div>
      )}
      
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        >
          <div className="h-full bg-gradient-to-r from-transparent to-white/20 rounded-full"></div>
        </div>
      </div>
      
      {showLabel && (
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-gray-500">
            {percentage.toFixed(1)}% complete
          </span>
          <span className="text-xs text-gray-500">
            {remaining > 0 ? `${formatCurrency(remaining)} to go` : 'Goal reached!'}
          </span>
        </div>
      )}
    </div>
  );
};

export default ProgressBar;