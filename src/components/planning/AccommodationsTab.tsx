import React from 'react';
import AccommodationCard from './AccommodationCard';
import { AccommodationData } from '../../types/itinerary';

interface AccommodationsTabProps {
  accommodations: AccommodationData[];
  onSelect: (accommodationId: string) => void;
}

const AccommodationsTab: React.FC<AccommodationsTabProps> = ({ accommodations, onSelect }) => {
  if (!accommodations || accommodations.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 bg-secondary-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-secondary-900 mb-2">No Accommodations Available</h3>
        <p className="text-secondary-600">
          No hotel options have been found for your itinerary yet.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="responsive-flex-col mb-4 sm:mb-6">
        <div className="flex items-center space-x-2 sm:space-x-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary-100 rounded-lg flex items-center justify-center">
            <svg className="w-3 h-3 sm:w-5 sm:h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
              />
            </svg>
          </div>
          <div>
            <h2 className="responsive-subheading text-secondary-900">Accommodations</h2>
            <p className="text-xs sm:text-sm text-secondary-600">
              {accommodations.length} hotel option{accommodations.length !== 1 ? 's' : ''} available
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
        {accommodations.map((accommodation, index) => (
          <AccommodationCard
            key={accommodation.id || index}
            accommodation={accommodation}
            onSelect={onSelect}
            showBookingLink={true}
          />
        ))}
      </div>
    </div>
  );
};

export default AccommodationsTab;