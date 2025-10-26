/// <reference types="google.maps" />
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { googlePlacesService, PlacePrediction} from '../../services/googlePlacesService';

export interface LocationData {
  name: string;
  latitude: number;
  longitude: number;
  placeId: string;
}

interface PlacesAutocompleteInputProps {
  value: string;
  onChange: (value: string, locationData?: LocationData) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  maxResults?: number;
  allowCustomValue?: boolean;
  skipPlaceDetails?: boolean;
}

const PlacesAutocompleteInput: React.FC<PlacesAutocompleteInputProps> = ({
  value,
  onChange,
  placeholder = '',
  className = '',
  disabled = false,
  required = false,
  error,
  maxResults = 8,
  allowCustomValue = true,
  skipPlaceDetails = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [predictions, setPredictions] = useState<PlacePrediction[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTimeout, setSearchTimeout] = useState<NodeJS.Timeout | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Debounced search function
  const searchPlaces = useCallback(async (searchTerm: string) => {
    if (!searchTerm.trim()) {
      setPredictions([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    try {
      const results = await googlePlacesService.searchCities(searchTerm);
      setPredictions(results.slice(0, maxResults));
      setIsOpen(results.length > 0);
      setHighlightedIndex(-1);
    } catch (error) {
      console.error('Error searching places:', error);
      setPredictions([]);
      setIsOpen(false);
    } finally {
      setIsLoading(false);
    }
  }, [maxResults]);

  // Handle input change with debouncing
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(newValue);

    // Clear existing timeout
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    // Set new timeout for debounced search
    const timeout = setTimeout(() => {
      searchPlaces(newValue);
    }, 300); // 300ms debounce

    setSearchTimeout(timeout);
  };

  // Handle place selection
  const handlePlaceSelect = async (prediction: PlacePrediction) => {
    setIsLoading(true);
    try {
      if (skipPlaceDetails) {
        // Skip place details and just use the prediction data
        onChange(prediction.description);
        setIsOpen(false);
        setHighlightedIndex(-1);
        setPredictions([]);
        inputRef.current?.blur();
        return;
      }

      const placeDetails = await googlePlacesService.getPlaceDetails(prediction.placeId);

      const locationData: LocationData = {
        name: placeDetails.name,
        latitude: placeDetails.latitude,
        longitude: placeDetails.longitude,
        placeId: placeDetails.placeId,
      };

      onChange(prediction.mainText, locationData);
      setIsOpen(false);
      setHighlightedIndex(-1);
      setPredictions([]);
      inputRef.current?.blur();
    } catch (error) {
      console.error('Error getting place details:', error);
      // Fallback to just setting the text value
      onChange(prediction.mainText);
      setIsOpen(false);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' && predictions.length > 0) {
        setIsOpen(true);
        setHighlightedIndex(0);
        e.preventDefault();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex(prev =>
          prev < predictions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex(prev => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < predictions.length) {
          handlePlaceSelect(predictions[highlightedIndex]);
        } else if (allowCustomValue && value.trim()) {
          setIsOpen(false);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setHighlightedIndex(-1);
        inputRef.current?.blur();
        break;
      case 'Tab':
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  // Handle input focus
  const handleFocus = () => {
    if (predictions.length > 0) {
      setIsOpen(true);
    }
  };

  // Handle input blur
  const handleBlur = () => {
    // Delay closing to allow option selection
    setTimeout(() => {
      setIsOpen(false);
      setHighlightedIndex(-1);
    }, 150);
  };

  // Scroll highlighted option into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const highlightedElement = listRef.current.children[highlightedIndex] as HTMLElement;
      if (highlightedElement) {
        highlightedElement.scrollIntoView({
          block: 'nearest',
        });
      }
    }
  }, [highlightedIndex]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  }, [searchTimeout]);

  const inputClasses = `
    input-field
    ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-500' : ''}
    ${className}
  `.trim();

  return (
    <div className="relative">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          className={inputClasses}
          disabled={disabled}
          required={required}
          autoComplete="off"
        />
        
        {/* Loading indicator */}
        {isLoading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
          </div>
        )}
      </div>

      {/* Dropdown */}
      {isOpen && predictions.length > 0 && (
        <ul
          ref={listRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto"
        >
          {predictions.map((prediction, index) => (
            <li
              key={prediction.placeId}
              className={`
                px-3 py-3 cursor-pointer border-b border-gray-100 last:border-b-0
                ${
                  index === highlightedIndex
                    ? 'bg-primary-50 text-primary-900'
                    : 'text-gray-900 hover:bg-gray-50'
                }
              `}
              onMouseDown={() => handlePlaceSelect(prediction)}
              onMouseEnter={() => setHighlightedIndex(index)}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{prediction.mainText}</div>
                  {prediction.secondaryText && (
                    <div className="text-xs text-gray-500 truncate">{prediction.secondaryText}</div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* No results message */}
      {isOpen && value.trim() && predictions.length === 0 && !isLoading && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          <div className="px-3 py-3 text-sm text-gray-500 flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span>
              {allowCustomValue ? 'No places found. Press Enter to use custom value.' : 'No places found.'}
            </span>
          </div>
        </div>
      )}

      {/* Loading state when searching */}
      {isLoading && value.trim() && predictions.length === 0 && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          <div className="px-3 py-3 text-sm text-gray-500 flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
            <span>Searching places...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlacesAutocompleteInput;
