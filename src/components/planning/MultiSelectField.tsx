import React from 'react';

interface Option {
  value: string;
  label: string;
}

interface MultiSelectFieldProps {
  label: string;
  description?: string;
  options: Option[];
  values: string[];
  onChange: (values: string[]) => void;
  disabled?: boolean;
  maxSelections?: number;
}

const MultiSelectField: React.FC<MultiSelectFieldProps> = ({
  label,
  description,
  options,
  values,
  onChange,
  disabled = false,
  maxSelections,
}) => {
  const handleToggle = (value: string) => {
    if (values.includes(value)) {
      // Remove value
      onChange(values.filter(v => v !== value));
    } else {
      // Add value (if not at max limit)
      if (!maxSelections || values.length < maxSelections) {
        onChange([...values, value]);
      }
    }
  };

  const isSelected = (value: string) => values.includes(value);
  const isMaxReached = maxSelections && values.length >= maxSelections;

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-secondary-900">{label}</label>
        {description && <p className="text-sm text-secondary-600 mt-1">{description}</p>}
        {maxSelections && (
          <p className="text-xs text-secondary-500 mt-1">
            Select up to {maxSelections} options ({values.length}/{maxSelections} selected)
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map(option => {
          const selected = isSelected(option.value);
          const canSelect = !isMaxReached || selected;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleToggle(option.value)}
              disabled={disabled || !canSelect}
              className={`
                p-3 text-left text-sm rounded-lg border transition-all duration-200
                ${
                  selected
                    ? 'bg-primary-50 border-primary-200 text-primary-900'
                    : 'bg-white border-secondary-200 text-secondary-700 hover:border-secondary-300'
                }
                ${
                  disabled || !canSelect
                    ? 'opacity-50 cursor-not-allowed'
                    : 'cursor-pointer hover:shadow-sm'
                }
              `}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{option.label}</span>
                {selected && (
                  <svg
                    className="w-4 h-4 text-primary-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {values.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {values.map(value => {
            const option = options.find(opt => opt.value === value);
            return (
              <span
                key={value}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800"
              >
                {option?.label || value}
                <button
                  type="button"
                  onClick={() => handleToggle(value)}
                  disabled={disabled}
                  className="ml-1.5 inline-flex items-center justify-center w-4 h-4 rounded-full text-primary-600 hover:bg-primary-200 hover:text-primary-800"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </span>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MultiSelectField;
