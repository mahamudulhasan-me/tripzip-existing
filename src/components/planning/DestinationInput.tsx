import React from 'react';

interface DestinationInputProps {
  destinations: string[];
  onChange: (destinations: string[]) => void;
  disabled?: boolean;
}

const DestinationInput: React.FC<DestinationInputProps> = ({
  destinations,
  onChange,
  disabled = false,
}) => {
  const handleDestinationChange = (index: number, value: string) => {
    const newDestinations = [...destinations];
    newDestinations[index] = value;
    onChange(newDestinations);
  };

  const addDestination = () => {
    if (destinations.length < 10) {
      // Reasonable limit
      onChange([...destinations, '']);
    }
  };

  const removeDestination = (index: number) => {
    if (destinations.length > 1) {
      const newDestinations = destinations.filter((_, i) => i !== index);
      onChange(newDestinations);
    }
  };

  return (
    <div className="space-y-3">
      {destinations.map((destination, index) => (
        <div key={index} className="flex items-center space-x-3">
          <div className="flex-1">
            <input
              type="text"
              value={destination}
              onChange={e => handleDestinationChange(index, e.target.value)}
              placeholder={index === 0 ? 'e.g., Paris, France' : 'Add another destination'}
              className="input-field"
              disabled={disabled}
            />
          </div>

          {destinations.length > 1 && (
            <button
              type="button"
              onClick={() => removeDestination(index)}
              className="p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
              disabled={disabled}
              title="Remove destination"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          )}
        </div>
      ))}

      {destinations.length < 10 && (
        <button
          type="button"
          onClick={addDestination}
          className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
          disabled={disabled}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Add Another Destination</span>
        </button>
      )}

      <p className="text-xs text-secondary-500">
        You can add up to 10 destinations. Each destination will be included in your itinerary.
      </p>
    </div>
  );
};

export default DestinationInput;
