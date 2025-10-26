import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import { EnhancedItineraryData, TripHighlight } from '../../types/itinerary';

interface TripHighlightsProps {
  itinerary: EnhancedItineraryData;
}

const TripHighlights: React.FC<TripHighlightsProps> = ({ itinerary }) => {
  // Generate default highlights from itinerary data
  const generateHighlights = (): TripHighlight[] => {
    const highlights: TripHighlight[] = [];

    // Total cost highlight
    if (itinerary.totalCost > 0) {
      highlights.push({
        title: 'Total Cost',
        description: 'Complete trip cost',
        icon: '💰',
        value: formatCurrency(itinerary.totalCost, itinerary.currency)
      });
    }

    // Duration highlight
    if (itinerary.durationDays > 0) {
      highlights.push({
        title: 'Duration',
        description: 'Trip length',
        icon: '📅',
        value: `${itinerary.durationDays} ${itinerary.durationDays === 1 ? 'day' : 'days'}`
      });
    }

    // Traveler count highlight
    if (itinerary.travelerCount > 0) {
      highlights.push({
        title: 'Travelers',
        description: 'Number of travelers',
        icon: '👥',
        value: `${itinerary.travelerCount} ${itinerary.travelerCount === 1 ? 'person' : 'people'}`
      });
    }

    // Destinations highlight
    if (itinerary.destinations && itinerary.destinations.length > 0) {
      highlights.push({
        title: 'Destinations',
        description: 'Cities to visit',
        icon: '🌍',
        value: `${itinerary.destinations.length} ${itinerary.destinations.length === 1 ? 'city' : 'cities'}`
      });
    }

    // Activities highlight
    if (itinerary.activities && itinerary.activities.length > 0) {
      highlights.push({
        title: 'Activities',
        description: 'Things to do',
        icon: '🎯',
        value: `${itinerary.activities.length} activities`
      });
    }

    // Accommodations highlight
    if (itinerary.accommodations && itinerary.accommodations.length > 0) {
      highlights.push({
        title: 'Hotels',
        description: 'Accommodation options',
        icon: '🏨',
        value: `${itinerary.accommodations.length} options`
      });
    }

    return highlights;
  };

  const highlights = itinerary.highlights || generateHighlights();

  if (highlights.length === 0) {
    return null;
  }

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-secondary-900 mb-4">Trip Highlights</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {highlights.map((highlight, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg p-4 text-center border border-primary-200"
          >
            <div className="text-2xl mb-2">{highlight.icon}</div>
            <div className="text-lg font-bold text-primary-700 mb-1">
              {highlight.value}
            </div>
            <div className="text-sm font-medium text-secondary-900 mb-1">
              {highlight.title}
            </div>
            <div className="text-xs text-secondary-600">
              {highlight.description}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TripHighlights;