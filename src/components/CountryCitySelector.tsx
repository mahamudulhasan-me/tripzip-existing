import React, { useState, useEffect } from 'react';
import { getAvailableCountries, getTopCitiesForCountry } from '../utils/cities';
import PlacesAutocompleteInput, { LocationData } from './common/PlacesAutocompleteInput';
import { googlePlacesService } from '../services/googlePlacesService';


// Define types for option objects
interface OptionType {
  value: string;
  label: string;
}

interface CountryCitySelectorProps {
  selectedCountry: string;
  selectedCities: string[];
  selectedCitiesDetails?: { [cityName: string]: LocationData };
  onCountryChange: (country: string) => void;
  onCitiesChange: (cities: string[]) => void;
  onCitiesDetailsChange?: (citiesDetails: { [cityName: string]: LocationData }) => void;
  error?: string;
  disabled?: boolean;
}

export const CountryCitySelector: React.FC<CountryCitySelectorProps> = ({
  selectedCountry,
  selectedCities,
  selectedCitiesDetails = {},
  onCountryChange,
  onCitiesChange,
  onCitiesDetailsChange,
  error,
  disabled = false,
}) => {
  const [availableCountries] = useState(() => getAvailableCountries());
  const [availableCities, setAvailableCities] = useState<OptionType[]>([]);
  const [customCities, setCustomCities] = useState<OptionType[]>([]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [countrySearchTerm, setCountrySearchTerm] = useState('');
  const [showCustomCityInput, setShowCustomCityInput] = useState(false);
  const [customCityName, setCustomCityName] = useState('');
  const [customCityLocationData, setCustomCityLocationData] = useState<LocationData | null>(null);
  
  // Internal state to accumulate city details and avoid race conditions
  const [internalCitiesDetails, setInternalCitiesDetails] = useState<{ [cityName: string]: LocationData }>(selectedCitiesDetails);

  // Sync internal state with prop changes (for country changes)
  useEffect(() => {
    setInternalCitiesDetails(selectedCitiesDetails);
  }, [selectedCitiesDetails]);


  // Update available cities when country changes
  useEffect(() => {
    if (selectedCountry) {
      const predefinedCities = getTopCitiesForCountry(selectedCountry);
      setAvailableCities(predefinedCities);
      
      // Clear selected cities if they're not available in predefined or custom cities
      const allAvailableCities = [...predefinedCities, ...customCities];
      const validCities = selectedCities.filter(city => 
        allAvailableCities.some(c => c.value === city)
      );
      if (validCities.length !== selectedCities.length) {
        onCitiesChange(validCities);
      }
    } else {
      setAvailableCities([]);
      setCustomCities([]);
      onCitiesChange([]);
    }
  }, [selectedCountry]);

  // Combine predefined and custom cities for display (custom cities first)
  const allCities = [...customCities, ...availableCities];

  const handleCountrySelect = (country: string) => {
    onCountryChange(country);
    setShowCountryDropdown(false);
    setCountrySearchTerm('');
  };

  const handleCityToggle = async (city: string) => {
    if (selectedCities.includes(city)) {
      // Remove city from selection
      const newSelectedCities = selectedCities.filter(c => c !== city);
      onCitiesChange(newSelectedCities);
      
      // Remove from city details if exists
      if (internalCitiesDetails[city]) {
        const newCitiesDetails = { ...internalCitiesDetails };
        delete newCitiesDetails[city];
        setInternalCitiesDetails(newCitiesDetails);
        console.log(`Removed city details for ${city}:`, newCitiesDetails);
        
        // Call parent callback after state update
        if (onCitiesDetailsChange) {
          setTimeout(() => onCitiesDetailsChange(newCitiesDetails), 0);
        }
      }
    } else if (selectedCities.length < 6) {
      // Add city to selection
      const newSelectedCities = [...selectedCities, city];
      onCitiesChange(newSelectedCities);
      
      // Fetch location details for predefined city
      if (onCitiesDetailsChange && selectedCountry) {
        try {
          // Search for the city with country context for better accuracy
          const searchQuery = `${city}, ${selectedCountry}`;
          const searchResults = await googlePlacesService.searchCities(searchQuery);
          
          if (searchResults.length > 0) {
            // Get detailed information for the first (most relevant) result
            const placeDetails = await googlePlacesService.getPlaceDetails(searchResults[0].placeId);
            
            const locationData: LocationData = {
              name: placeDetails.name,
              latitude: placeDetails.latitude,
              longitude: placeDetails.longitude,
              placeId: placeDetails.placeId,
            };
            
            // Update city details using internal state to avoid race conditions
            setInternalCitiesDetails(prev => {
              const newCitiesDetails = {
                ...prev,
                [city]: locationData
              };
              
              // Call parent callback after state update
              if (onCitiesDetailsChange) {
                // Use setTimeout to avoid calling setState during render
                setTimeout(() => onCitiesDetailsChange(newCitiesDetails), 0);
              }
              
              return newCitiesDetails;
            });
          } else {
              console.warn(`No search results found for ${city}, ${selectedCountry}`);
          }
        } catch (error) {
          console.error(`Failed to fetch location details for ${city}:`, error);
          // Continue without location details - city will still be selected
        }
      }
    }
  };

  const handleAddCustomCity = () => {
    const trimmedCityName = customCityName.trim();
    if (trimmedCityName) {
      // Add to custom cities list if not already present
      if (!customCities.some(city => city.value === trimmedCityName)) {
        const newCity: OptionType = {
          value: trimmedCityName,
          label: trimmedCityName
        };
        setCustomCities(prev => [...prev, newCity]);
      }
      
      // Add to selected cities if not already selected and under limit
      if (!selectedCities.includes(trimmedCityName) && selectedCities.length < 6) {
        const newSelectedCities = [...selectedCities, trimmedCityName];
        onCitiesChange(newSelectedCities);
        
        // Store location data if available
        if (customCityLocationData && onCitiesDetailsChange) {
          const newCitiesDetails = {
            ...selectedCitiesDetails,
            [trimmedCityName]: {
              name: customCityLocationData.name,
              latitude: customCityLocationData.latitude,
              longitude: customCityLocationData.longitude,
              placeId: customCityLocationData.placeId,
            }
          };
          onCitiesDetailsChange(newCitiesDetails);
        }
      }
      
      // Reset form
      setCustomCityName('');
      setCustomCityLocationData(null);
      setShowCustomCityInput(false);
    }
  };


  const filteredCountries = availableCountries.filter(country =>
    country.label.toLowerCase().includes(countrySearchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Country Selection */}
      <div>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            value={selectedCountry || countrySearchTerm}
            onChange={(e) => {
              const newValue = e.target.value;
              setCountrySearchTerm(newValue);
              setShowCountryDropdown(true);
              // Clear selected country when user starts typing
              if (selectedCountry && newValue !== selectedCountry) {
                onCountryChange('');
              }
              if (!newValue) {
                onCountryChange('');
              }
            }}
            onFocus={() => {
              // Only show dropdown if there's already text in the field
              if (countrySearchTerm.trim()) {
                setShowCountryDropdown(true);
              }
            }}
            onBlur={() => {
              // Delay closing to allow option selection
              setTimeout(() => {
                setShowCountryDropdown(false);
              }, 150);
            }}
            placeholder="Select destination country"
            disabled={disabled}
            style={{
              width: '100%',
              padding: '12px',
              border: error ? '2px solid #f44336' : '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
          {showCountryDropdown && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #ddd',
              borderRadius: '4px',
              maxHeight: '200px',
              overflowY: 'auto',
              zIndex: 1000,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              {filteredCountries.map((country) => (
                <div
                  key={country.value}
                  onClick={() => handleCountrySelect(country.value)}
                  style={{
                    padding: '12px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #eee',
                    backgroundColor: selectedCountry === country.value ? '#f0f0f0' : 'white'
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.backgroundColor = '#f5f5f5';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.backgroundColor = 
                      selectedCountry === country.value ? '#f0f0f0' : 'white';
                  }}
                >
                  {country.label}
                </div>
              ))}
            </div>
          )}
        </div>
        {error && (
          <div style={{ color: '#f44336', fontSize: '12px', marginTop: '4px' }}>
            {error}
          </div>
        )}
      </div>

      {/* City Selection */}
      {selectedCountry && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <label style={{ fontWeight: 600, fontSize: '14px' }}>
              Cities to Visit
            </label>
            {!showCustomCityInput && (
              <button
                type="button"
                onClick={() => setShowCustomCityInput(true)}
                disabled={disabled}
                style={{
                  padding: '4px 12px',
                  fontSize: '12px',
                  backgroundColor: '#1976d2',
                  color: 'white',
                  border: 'none',
                  borderRadius: '16px',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  opacity: disabled ? 0.6 : 1,
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  if (!disabled) {
                    (e.target as HTMLElement).style.backgroundColor = '#1565c0';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!disabled) {
                    (e.target as HTMLElement).style.backgroundColor = '#1976d2';
                  }
                }}
              >
                + Add City
              </button>
            )}
          </div>

          {/* Custom City Input */}
          {showCustomCityInput && (
            <div style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '12px',
              padding: '12px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              backgroundColor: '#f9f9f9'
            }}>
              <div style={{ flex: 1 }}>
                <PlacesAutocompleteInput
                  value={customCityName}
                  onChange={(value: string, locationData?: LocationData) => {
                    setCustomCityName(value);
                    setCustomCityLocationData(locationData || null);
                  }}
                  placeholder="Enter city name..."
                  disabled={disabled}
                  allowCustomValue={true}
                  skipPlaceDetails={false}
                  className="custom-city-input"
                />
              </div>
              <button
                type="button"
                onClick={handleAddCustomCity}
                disabled={disabled || !customCityName.trim()}
                style={{
                  padding: '8px 16px',
                  fontSize: '14px',
                  backgroundColor: '#4caf50',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: disabled || !customCityName.trim() ? 'not-allowed' : 'pointer',
                  opacity: disabled || !customCityName.trim() ? 0.6 : 1
                }}
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setCustomCityName('');
                  setShowCustomCityInput(false);
                }}
                disabled={disabled}
                style={{
                  padding: '8px 16px',
                  fontSize: '14px',
                  backgroundColor: '#f44336',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  opacity: disabled ? 0.6 : 1
                }}
              >
                Cancel
              </button>
            </div>
          )}

          {/* Cities List */}
          {allCities.length > 0 && (
            <div style={{
              display: 'flex',
              gap: '8px',
              padding: '8px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              backgroundColor: '#fafafa',
              minHeight: '44px',
              overflowX: 'auto',
              overflowY: 'hidden',
              whiteSpace: 'nowrap'
            }}>
              {allCities.map((city) => {
                const isSelected = selectedCities.includes(city.value);
                const isDisabled = !isSelected && selectedCities.length >= 6;
                
                return (
                <label
                  key={city.value}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    cursor: isDisabled ? 'not-allowed' : 'pointer',
                    padding: '6px 14px',
                    border: isSelected ? '2px solid #1976d2' : '1px solid #e0e0e0',
                    borderRadius: '24px',
                    backgroundColor: isSelected ? '#1976d2' : (isDisabled ? '#f5f5f5' : 'white'),
                    color: isSelected ? 'white' : (isDisabled ? '#999' : '#555'),
                    fontSize: '13px',
                    fontWeight: isSelected ? 600 : 400,
                    transition: 'all 0.15s ease',
                    boxShadow: isSelected ? '0 2px 4px rgba(25, 118, 210, 0.2)' : '0 1px 2px rgba(0,0,0,0.05)',
                    userSelect: 'none',
                    flexShrink: 0,
                    whiteSpace: 'nowrap',
                    opacity: isDisabled ? 0.6 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected && !isDisabled) {
                      (e.target as HTMLElement).style.backgroundColor = '#f5f5f5';
                      (e.target as HTMLElement).style.borderColor = '#ccc';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected && !isDisabled) {
                      (e.target as HTMLElement).style.backgroundColor = 'white';
                      (e.target as HTMLElement).style.borderColor = '#e0e0e0';
                    }
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selectedCities.includes(city.value)}
                    onChange={() => handleCityToggle(city.value)}
                    disabled={disabled}
                    style={{ display: 'none' }}
                  />
                  {city.label}
                </label>
                );
              })}
            </div>
          )}
          
          <div style={{ color: '#888', fontSize: '11px', marginTop: '6px', fontStyle: 'italic' }}>
            {allCities.length > 0 
              ? `Select up to 6 cities from the list above or add custom cities. ${selectedCities.length}/6 selected.`
              : 'No suggested cities available. Use "Add Custom City" to add your preferred cities (max 6).'
            }
          </div>
        </div>
      )}

    </div>
  );
};

export default CountryCitySelector;
