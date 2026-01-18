interface ProgressBarProps {
  progress: number;
  total: number;
  completed: number;
  label?: string;
}

export const ProgressBar = ({ progress, total, completed, label }: ProgressBarProps) => {
  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          <span className="text-sm text-gray-600">
            {completed}/{total} ({progress}%)
          </span>
        </div>
      )}
      
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-primary-600 h-2.5 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
