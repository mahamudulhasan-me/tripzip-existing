import React, { useState } from 'react';

interface TextListFieldProps {
  label: string;
  description?: string;
  placeholder?: string;
  values: string[];
  onChange: (values: string[]) => void;
  disabled?: boolean;
  maxItems?: number;
}

const TextListField: React.FC<TextListFieldProps> = ({
  label,
  description,
  placeholder = 'Enter item',
  values,
  onChange,
  disabled = false,
  maxItems = 10,
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddItem = () => {
    const trimmedValue = inputValue.trim();
    if (trimmedValue && !values.includes(trimmedValue) && values.length < maxItems) {
      onChange([...values, trimmedValue]);
      setInputValue('');
    }
  };

  const handleRemoveItem = (index: number) => {
    onChange(values.filter((_, i) => i !== index));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddItem();
    }
  };

  const canAddMore = values.length < maxItems;

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-secondary-900">{label}</label>
        {description && <p className="text-sm text-secondary-600 mt-1">{description}</p>}
        <p className="text-xs text-secondary-500 mt-1">
          {values.length}/{maxItems} items
        </p>
      </div>

      {/* Input field */}
      <div className="flex space-x-2">
        <input
          type="text"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className="input-field flex-1"
          disabled={disabled || !canAddMore}
        />
        <button
          type="button"
          onClick={handleAddItem}
          disabled={disabled || !inputValue.trim() || !canAddMore}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Add
        </button>
      </div>

      {/* List of items */}
      {values.length > 0 && (
        <div className="space-y-2">
          {values.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 bg-secondary-50 border border-secondary-200 rounded-md"
            >
              <span className="text-sm text-secondary-900">{item}</span>
              <button
                type="button"
                onClick={() => handleRemoveItem(index)}
                disabled={disabled}
                className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition-colors"
                title="Remove item"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {!canAddMore && (
        <p className="text-xs text-orange-600">Maximum number of items reached ({maxItems})</p>
      )}
    </div>
  );
};

export default TextListField;
