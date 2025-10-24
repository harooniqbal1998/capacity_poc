interface ForecastCardProps {
  count: number;
  isActive: boolean;
  onFilterChange: (active: boolean) => void;
}

export default function ForecastCard({ count, isActive, onFilterChange }: ForecastCardProps) {
  return (
    <button
      onClick={() => onFilterChange(!isActive)}
      className={`bg-white border rounded-lg p-6 shadow-sm hover:shadow-md transition-all text-left w-full ${
        isActive ? 'ring-2 ring-purple-500 border-purple-500 bg-purple-50' : 'border-gray-200'
      }`}
    >
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-gray-600">Forecast</h3>
        <p className="text-xs text-gray-500">
          Devices that may need attention in the future
        </p>
        <div className={`text-5xl font-bold pt-2 ${isActive ? 'text-purple-600' : 'text-gray-900'}`}>
          {count}
        </div>
      </div>
    </button>
  );
}

