import React from 'react';
import { TRAVEL_OPTIONS } from '../../utils/constants';
import MultiSelectField from './MultiSelectField';
import TextListField from './TextListField';

interface AdvancedPreferencesProps {
  preferences: {
    travelerTypes?: string[];
    travelStyle?: string[];
    accommodationType?: string[];
    transportationModes?: string[];
    activityPreferences?: string[];
    dietaryRestrictions?: string[];
    accessibilityNeeds?: string[];
    mustHave?: string[];
    mustAvoid?: string[];
  };
  onChange: (preferences: Partial<AdvancedPreferencesProps['preferences']>) => void;
  disabled?: boolean;
}

const AdvancedPreferences: React.FC<AdvancedPreferencesProps> = ({
  preferences,
  onChange,
  disabled = false,
}) => {
  const handleMultiSelectChange = (field: string, values: string[]) => {
    onChange({
      ...preferences,
      [field]: values,
    });
  };

  const handleTextListChange = (field: string, values: string[]) => {
    onChange({
      ...preferences,
      [field]: values,
    });
  };

  return (
    <div className="space-y-8">
      {/* Travel Style Section */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-secondary-900 border-b border-secondary-200 pb-2">
          Travel Style & Preferences
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MultiSelectField
            label="Traveler Type"
            description="What type of trip is this?"
            options={TRAVEL_OPTIONS.TRAVELER_TYPES}
            values={preferences.travelerTypes || []}
            onChange={values => handleMultiSelectChange('travelerTypes', values)}
            disabled={disabled}
          />

          <MultiSelectField
            label="Travel Style"
            description="What kind of experiences do you prefer?"
            options={TRAVEL_OPTIONS.TRAVEL_STYLES}
            values={preferences.travelStyle || []}
            onChange={values => handleMultiSelectChange('travelStyle', values)}
            disabled={disabled}
          />
        </div>
      </div>

      {/* Accommodation & Transportation */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-secondary-900 border-b border-secondary-200 pb-2">
          Accommodation & Transportation
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MultiSelectField
            label="Accommodation Types"
            description="What types of accommodation do you prefer?"
            options={TRAVEL_OPTIONS.ACCOMMODATION_TYPES}
            values={preferences.accommodationType || []}
            onChange={values => handleMultiSelectChange('accommodationType', values)}
            disabled={disabled}
          />

          <MultiSelectField
            label="Transportation Modes"
            description="How do you prefer to get around?"
            options={TRAVEL_OPTIONS.TRANSPORTATION_MODES}
            values={preferences.transportationModes || []}
            onChange={values => handleMultiSelectChange('transportationModes', values)}
            disabled={disabled}
          />
        </div>
      </div>

      {/* Activities & Interests */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-secondary-900 border-b border-secondary-200 pb-2">
          Activities & Interests
        </h3>

        <MultiSelectField
          label="Activity Preferences"
          description="What activities interest you most?"
          options={TRAVEL_OPTIONS.ACTIVITY_PREFERENCES}
          values={preferences.activityPreferences || []}
          onChange={values => handleMultiSelectChange('activityPreferences', values)}
          disabled={disabled}
        />
      </div>

      {/* Special Requirements */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-secondary-900 border-b border-secondary-200 pb-2">
          Special Requirements
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <MultiSelectField
            label="Dietary Restrictions"
            description="Any dietary requirements we should know about?"
            options={TRAVEL_OPTIONS.DIETARY_RESTRICTIONS}
            values={preferences.dietaryRestrictions || []}
            onChange={values => handleMultiSelectChange('dietaryRestrictions', values)}
            disabled={disabled}
          />

          <MultiSelectField
            label="Accessibility Needs"
            description="Any accessibility requirements?"
            options={TRAVEL_OPTIONS.ACCESSIBILITY_NEEDS}
            values={preferences.accessibilityNeeds || []}
            onChange={values => handleMultiSelectChange('accessibilityNeeds', values)}
            disabled={disabled}
          />
        </div>
      </div>

      {/* Custom Preferences */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-secondary-900 border-b border-secondary-200 pb-2">
          Custom Preferences
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextListField
            label="Must Have"
            description="Things that are essential for your trip"
            placeholder="e.g., WiFi, Pool, Pet-friendly"
            values={preferences.mustHave || []}
            onChange={values => handleTextListChange('mustHave', values)}
            disabled={disabled}
          />

          <TextListField
            label="Must Avoid"
            description="Things you want to avoid"
            placeholder="e.g., Crowds, Heights, Spicy food"
            values={preferences.mustAvoid || []}
            onChange={values => handleTextListChange('mustAvoid', values)}
            disabled={disabled}
          />
        </div>
      </div>

      {/* Help Text */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-md">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-blue-800">Advanced Preferences are Optional</h3>
            <p className="mt-1 text-sm text-blue-700">
              These preferences help us create a more personalized itinerary. You can skip any
              sections that don't apply to your trip. The more information you provide, the better
              we can tailor your travel plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedPreferences;
