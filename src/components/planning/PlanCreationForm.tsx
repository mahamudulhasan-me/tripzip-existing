import React, { useState, useEffect } from 'react';
import { UserInputs } from '../../store/plansSlice';
import { validateTravelPlan } from '../../utils/validators';
import { BUDGET_CATEGORIES, TRAVEL_CONSTANTS } from '../../utils/constants';
import { COUNTRIES } from '../../utils/countries';
// import { getCitiesForCountry } from '../../utils/cities';
import { locationService } from '../../services/locationService';
// import AdvancedPreferences from './AdvancedPreferences';
import FormField from './FormField';
import AutocompleteInput from '../common/AutocompleteInput';
import PlacesAutocompleteInput, { LocationData } from '../common/PlacesAutocompleteInput';
import CountryCitySelector from '../CountryCitySelector';

interface LocationDetails {
  name?: string;
  latitude?: number;
  longitude?: number;
  place_id?: string;
}

interface FormData {
  // Required fields
  origin: string;
  originLocation?: LocationDetails;
  startDate: string;
  endDate: string;
  budgetCategory: string;
  budgetCurrency: string;
  travelerCount: number;
  // Traveler information for visa requirements
  nationality: string;
  residency: string;
  // Advanced preferences
  travelerTypes: string[];
  travelStyle: string[];
  accommodationType: string[];
  transportationModes: string[];
  activityPreferences: string[];
  dietaryRestrictions: string[];
  accessibilityNeeds: string[];
  mustHave: string[];
  mustAvoid: string[];
  // Destination selection
  destinationCountry: string;
  selectedCities?: string[];
  selectedCitiesDetails?: { [cityName: string]: LocationDetails };
  // Form metadata
  title: string;
}

interface PlanCreationFormProps {
  onSubmit: (title: string, userInputs: UserInputs) => void;
  isLoading: boolean;
  disabled?: boolean;
}

const PlanCreationForm: React.FC<PlanCreationFormProps> = ({
  onSubmit,
  isLoading,
  disabled = false,
}) => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    origin: '',
    destinationCountry: '',
    selectedCities: [],
    selectedCitiesDetails: {},
    startDate: '',
    endDate: '',
    budgetCategory: 'super_economy',
    budgetCurrency: 'USD',
    travelerCount: 1,
    // Traveler information for visa requirements
    nationality: '',
    residency: '',
    // Advanced preferences
    travelerTypes: [],
    travelStyle: [],
    accommodationType: [],
    transportationModes: [],
    activityPreferences: [],
    dietaryRestrictions: [],
    accessibilityNeeds: [],
    mustHave: [],
    mustAvoid: [],
  });

  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  // const [showAdvanced, setShowAdvanced] = useState(false);

  // Load user's current location on component mount
  useEffect(() => {
    const loadCurrentLocation = async () => {
      setIsLoadingLocation(true);
      try {
        const location = await locationService.getCurrentLocation();
        if (location) {
          setFormData(prev => ({
            ...prev,
            nationality: prev.nationality || location.country,
            residency: prev.residency || location.country,
            origin: prev.origin || location.cityWithCountryCode,
          }));
          // City options will be handled by PlacesAutocompleteInput component
        }
      } catch (error) {
        console.warn('Failed to load current location:', error);
      } finally {
        setIsLoadingLocation(false);
      }
    };

    loadCurrentLocation();
  }, []);

  const handleInputChange = (field: string, value: any, locationData?: LocationDetails) => {
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value,
      };

      // Store location data if provided
      if (locationData && field === 'origin') {
        newData.originLocation = locationData;
      }

      // Auto-fill residency when nationality is selected
      if (field === 'nationality' && value && !prev.residency) {
        newData.residency = value;
      }

      // City validation will be handled by PlacesAutocompleteInput component
      if (field === 'residency' && value) {
        // Clear origin when residency changes
        if (prev.origin) {
          newData.origin = '';
          newData.originLocation = undefined;
        }
      }

      return newData;
    });

    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  const handleOriginChange = (value: string, locationData?: LocationData) => {
    const locationDetails: LocationDetails | undefined = locationData ? {
      name: locationData.name,
      latitude: locationData.latitude,
      longitude: locationData.longitude,
      place_id: locationData.placeId,
    } : undefined;

    handleInputChange('origin', value, locationDetails);
  };


  const handleCountryChange = (country: string) => {
    handleInputChange('destinationCountry', country);
    
    // Clear selected cities and their details when country changes
    setFormData(prev => ({
      ...prev,
      selectedCities: [],
      selectedCitiesDetails: {}
    }));
  };

  const handleCitiesChange = (cities: string[]) => {
    handleInputChange('selectedCities', cities);
  };

  const handleCitiesDetailsChange = (citiesDetails: { [cityName: string]: LocationData }) => {
    // Convert LocationData to LocationDetails for form storage
    const convertedDetails: { [cityName: string]: LocationDetails } = {};
    Object.entries(citiesDetails).forEach(([cityName, locationData]) => {
      convertedDetails[cityName] = {
        name: locationData.name,
        latitude: locationData.latitude,
        longitude: locationData.longitude,
        place_id: locationData.placeId,
      };
    });
    
    // Replace the entire selectedCitiesDetails object (don't merge)
    setFormData(prev => ({
      ...prev,
      selectedCitiesDetails: convertedDetails
    }));
  };

  // const handleAdvancedPreferencesChange = (preferences: Partial<FormData>) => {
  //   setFormData(prev => ({
  //     ...prev,
  //     ...preferences,
  //   }));
  // };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Use selectedCities for validation if available, otherwise fall back to destinations
    const destinations = (formData.selectedCities && formData.selectedCities.length > 0) ? formData.selectedCities : [''];

    const validationData = {
      title: formData.title,
      origin: formData.origin,
      destinations: destinations,
      destinationCountry: formData.destinationCountry,
      selectedCities: formData.selectedCities,
      startDate: formData.startDate,
      endDate: formData.endDate,
      budgetCategory: formData.budgetCategory,
      budgetCurrency: formData.budgetCurrency,
      travelerCount: formData.travelerCount,
      nationality: formData.nationality,
    };

    // Validate form
    const validation = validateTravelPlan(validationData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Prepare user inputs - use selectedCities and destinationCountry
    const userInputs: UserInputs = {
      origin: formData.origin,
      originLocation: formData.originLocation,
      destinationCountry: formData.destinationCountry,
      selectedCities: formData.selectedCities,
      selectedCitiesDetails: formData.selectedCitiesDetails,
      startDate: formData.startDate,
      endDate: formData.endDate,
      budgetCategory: formData.budgetCategory,
      budgetCurrency: formData.budgetCurrency,
      travelerCount: formData.travelerCount,
      nationality: formData.nationality,
      ...(formData.residency.trim() && { residency: formData.residency }),
      // Only include advanced preferences if they have values
      ...(formData.travelerTypes.length > 0 && { travelerTypes: formData.travelerTypes }),
      ...(formData.travelStyle.length > 0 && { travelStyle: formData.travelStyle }),
      ...(formData.accommodationType.length > 0 && {
        accommodationType: formData.accommodationType,
      }),
      ...(formData.transportationModes.length > 0 && {
        transportationModes: formData.transportationModes,
      }),
      ...(formData.activityPreferences.length > 0 && {
        activityPreferences: formData.activityPreferences,
      }),
      ...(formData.dietaryRestrictions.length > 0 && {
        dietaryRestrictions: formData.dietaryRestrictions,
      }),
      ...(formData.accessibilityNeeds.length > 0 && {
        accessibilityNeeds: formData.accessibilityNeeds,
      }),
      ...(formData.mustHave.length > 0 && { mustHave: formData.mustHave }),
      ...(formData.mustAvoid.length > 0 && { mustAvoid: formData.mustAvoid }),
    };

    onSubmit(formData.title, userInputs);
  };

  // Calculate trip duration
  const getTripDuration = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return 0;
  };

  const tripDuration = getTripDuration();

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Information Card */}
      <div className="card">
        <h2 className="text-xl font-semibold text-secondary-900 mb-6">Basic Information</h2>

        <div className="space-y-6">
          {/* Plan Title */}
          <FormField
            label="Plan Title"
            required
            error={errors.title}
            description="Give your travel plan a memorable name"
          >
            <input
              type="text"
              value={formData.title}
              onChange={e => handleInputChange('title', e.target.value)}
              placeholder="e.g., Summer Adventure in Europe"
              className="input-field"
              disabled={disabled}
            />
          </FormField>

          {/* Nationality */}
          <FormField
            label="Nationality"
            required
            error={errors.nationality}
            description="Your passport country for visa requirements"
          >
            <div className="relative">
              <AutocompleteInput
                value={formData.nationality}
                onChange={value => handleInputChange('nationality', value)}
                options={COUNTRIES}
                placeholder={isLoadingLocation ? "Detecting location..." : "e.g., United States, Canada, United Kingdom"}
                disabled={disabled || isLoadingLocation}
                required
                error={errors.nationality}
              />
              {isLoadingLocation && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                </div>
              )}
            </div>
          </FormField>

          {/* Residency */}
          {/* <FormField
            label="Country of Residence (Optional)"
            error={errors.residency}
            description="If different from nationality, specify your country of residence"
          >
            <div className="relative">
              <AutocompleteInput
                value={formData.residency}
                onChange={value => handleInputChange('residency', value)}
                options={COUNTRIES}
                placeholder={isLoadingLocation ? "Detecting location..." : "e.g., Germany, Australia (leave blank if same as nationality)"}
                disabled={disabled || isLoadingLocation}
                error={errors.residency}
              />
              {isLoadingLocation && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                </div>
              )}
            </div>
          </FormField> */}

          {/* Origin */}
          <FormField
            label="Where are you traveling from?"
            required
            error={errors.origin}
            description="Your departure city with location details"
          >
            <PlacesAutocompleteInput
              value={formData.origin}
              onChange={handleOriginChange}
              placeholder={isLoadingLocation ? "Detecting location..." : "e.g., New York, Los Angeles, London"}
              disabled={disabled || isLoadingLocation}
              required
              error={errors.origin}
              allowCustomValue={true}
              skipPlaceDetails={true}
            />
          </FormField>

          {/* Destinations - Country and City Selector */}
          <FormField
            label="Where do you want to go?"
            required
            error={errors.destinations}
            description="Select your destination country and choose cities to visit"
          >
            <CountryCitySelector
              selectedCountry={formData.destinationCountry || ''}
              selectedCities={formData.selectedCities || []}
              selectedCitiesDetails={formData.selectedCitiesDetails ? 
                Object.fromEntries(
                  Object.entries(formData.selectedCitiesDetails).map(([city, details]) => [
                    city, 
                    {
                      name: details.name || city,
                      latitude: details.latitude || 0,
                      longitude: details.longitude || 0,
                      placeId: details.place_id || '',
                    }
                  ])
                ) : undefined
              }
              onCountryChange={handleCountryChange}
              onCitiesChange={handleCitiesChange}
              onCitiesDetailsChange={handleCitiesDetailsChange}
              error={errors.destinations}
              disabled={disabled}
            />
          </FormField>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="Start Date" required error={errors.startDate}>
              <input
                type="date"
                value={formData.startDate}
                onChange={e => handleInputChange('startDate', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="input-field"
                disabled={disabled}
              />
            </FormField>

            <FormField label="End Date" required error={errors.endDate}>
              <input
                type="date"
                value={formData.endDate}
                onChange={e => handleInputChange('endDate', e.target.value)}
                min={formData.startDate || new Date().toISOString().split('T')[0]}
                className="input-field"
                disabled={disabled}
              />
            </FormField>
          </div>

          {/* Trip Duration Display */}
          {tripDuration > 0 && (
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-sm text-blue-800">
                <span className="font-medium">Trip Duration:</span> {tripDuration} day
                {tripDuration !== 1 ? 's' : ''}
                {tripDuration > TRAVEL_CONSTANTS.MAX_TRIP_DAYS && (
                  <span className="text-red-600 ml-2">
                    (Maximum {TRAVEL_CONSTANTS.MAX_TRIP_DAYS} days allowed)
                  </span>
                )}
              </p>
            </div>
          )}

          {errors.dateRange && <div className="text-sm text-red-600">{errors.dateRange}</div>}

          {/* Budget Category and Currency */}
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            <FormField label="Budget Category (US Dollar)" required error={errors.budgetCategory}>
              <select
                value={formData.budgetCategory}
                onChange={e => handleInputChange('budgetCategory', e.target.value)}
                className="input-field"
                disabled={disabled}
              >
                {BUDGET_CATEGORIES.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-secondary-600 mt-1">
                {BUDGET_CATEGORIES.find(cat => cat.value === formData.budgetCategory)?.description}
              </p>
            </FormField>

            {/* <FormField label="Currency" required error={errors.budgetCurrency}>
              <select
                value={formData.budgetCurrency}
                onChange={e => handleInputChange('budgetCurrency', e.target.value)}
                className="input-field"
                disabled={disabled}
              >
                {CURRENCIES.map(currency => (
                  <option key={currency.value} value={currency.value}>
                    {currency.label}
                  </option>
                ))}
              </select>
            </FormField> */}
          </div>

          {/* Traveler Count */}
          <FormField
            label="Number of Travelers"
            required
            error={errors.travelerCount}
            description="How many people will be traveling?"
          >
            <input
              type="number"
              value={formData.travelerCount}
              onChange={e => handleInputChange('travelerCount', parseInt(e.target.value) || 1)}
              min={TRAVEL_CONSTANTS.MIN_TRAVELERS}
              max={TRAVEL_CONSTANTS.MAX_TRAVELERS}
              className="input-field"
              disabled={disabled}
            />
          </FormField>
        </div>
      </div>

      {/* Advanced Preferences
      <div className="card">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex items-center justify-between text-left"
          disabled={disabled}
        >
          <div>
            <h2 className="text-xl font-semibold text-secondary-900">Advanced Preferences</h2>
            <p className="text-sm text-secondary-600 mt-1">
              Optional settings to customize your travel experience
            </p>
          </div>
          <svg
            className={`w-5 h-5 text-secondary-400 transition-transform ${
              showAdvanced ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {showAdvanced && (
          <div className="mt-6">
            <AdvancedPreferences
              preferences={{
                travelerTypes: formData.travelerTypes,
                travelStyle: formData.travelStyle,
                accommodationType: formData.accommodationType,
                transportationModes: formData.transportationModes,
                activityPreferences: formData.activityPreferences,
                dietaryRestrictions: formData.dietaryRestrictions,
                accessibilityNeeds: formData.accessibilityNeeds,
                mustHave: formData.mustHave,
                mustAvoid: formData.mustAvoid,
              }}
              onChange={handleAdvancedPreferencesChange}
              disabled={disabled}
            />
          </div>
        )}
      </div> */}

      {/* Submit Button */}
      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="btn-secondary"
          disabled={isLoading}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="btn-primary flex items-center space-x-2"
          disabled={disabled || isLoading}
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Creating Plan...</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <span>Create Travel Plan</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default PlanCreationForm;
