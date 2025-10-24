interface FilterCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  eventCount: number;
}

export default function FilterCheckbox({
  checked,
  onChange,
  eventCount,
}: FilterCheckboxProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        id="filter-events"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
      />
      <label
        htmlFor="filter-events"
        className="text-sm text-gray-600 cursor-pointer select-none"
      >
        View devices with recent events ({eventCount})
      </label>
    </div>
  );
}

