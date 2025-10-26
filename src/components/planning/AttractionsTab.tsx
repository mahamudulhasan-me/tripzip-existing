import React from 'react';
import { AttractionData } from '../../types/itinerary';
import AttractionCard from './AttractionCard';

interface AttractionsTabProps {
  attractions: AttractionData[];
  onSelect: (attractionId: string) => void;
}

const AttractionsTab: React.FC<AttractionsTabProps> = ({ attractions, onSelect }) => {
  if (!attractions || attractions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mb-4">
          <svg className="w-16 h-16 text-secondary-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-secondary-900 mb-2">No Attractions Available</h3>
        <p className="text-secondary-600">
          There are no attractions available for this itinerary yet.
        </p>
      </div>
    );
  }

  const selectedAttractions = attractions.filter(attraction => attraction.selected);
  const availableAttractions = attractions.filter(attraction => !attraction.selected);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="responsive-flex-col">
        <div>
          <h2 className="responsive-subheading text-secondary-900">Attractions</h2>
          <p className="text-secondary-600 text-xs sm:text-sm mt-1">
            Discover {attractions.length} amazing attractions for your trip
          </p>
        </div>
        
        {selectedAttractions.length > 0 && (
          <div className="text-right sm:text-left">
            <div className="text-xs sm:text-sm text-secondary-600">
              {selectedAttractions.length} selected
            </div>
            <div className="text-xs text-secondary-500">
              {availableAttractions.length} available
            </div>
          </div>
        )}
      </div>

      {/* Selected Attractions Section */}
      {selectedAttractions.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <svg className="w-5 h-5 text-primary-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <h3 className="text-lg font-semibold text-secondary-900">Selected Attractions</h3>
            <span className="ml-2 text-sm text-secondary-500">({selectedAttractions.length})</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {selectedAttractions.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                onSelect={onSelect}
                showBookingLink={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Available Attractions Section */}
      {availableAttractions.length > 0 && (
        <div>
          <div className="flex items-center mb-4">
            <svg className="w-5 h-5 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h3 className="text-lg font-semibold text-secondary-900">Available Attractions</h3>
            <span className="ml-2 text-sm text-secondary-500">({availableAttractions.length})</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {availableAttractions.map((attraction) => (
              <AttractionCard
                key={attraction.id}
                attraction={attraction}
                onSelect={onSelect}
                showBookingLink={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Summary Footer */}
      <div className="border-t border-secondary-200 pt-4 mt-8">
        <div className="flex items-center justify-between text-sm text-secondary-600">
          <span>
            Total attractions: {attractions.length}
          </span>
          <span>
            Selected: {selectedAttractions.length} | Available: {availableAttractions.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AttractionsTab;