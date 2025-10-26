import React from 'react';
import { formatCurrency } from '../../utils/formatters';
import { EnhancedItineraryData, CostBreakdown as CostBreakdownType } from '../../types/itinerary';

interface CostBreakdownProps {
  itinerary: EnhancedItineraryData;
}

const CostBreakdown: React.FC<CostBreakdownProps> = ({ itinerary }) => {
  // Generate cost breakdown from itinerary data if not provided
  const generateCostBreakdown = (): CostBreakdownType => {
    let flightsCost = 0;
    let accommodationsCost = 0;
    let activitiesCost = 0;
    let attractionsCost = 0;

    // Calculate flights cost
    if (itinerary.flights) {
      flightsCost = itinerary.flights
        .filter(flight => flight.selected)
        .reduce((sum, flight) => sum + (flight.price || 0), 0);
    }

    // Calculate accommodations cost
    if (itinerary.accommodations) {
      accommodationsCost = itinerary.accommodations
        .filter(accommodation => accommodation.selected)
        .reduce((sum, accommodation) => sum + (accommodation.totalPrice || 0), 0);
    }

    // Calculate activities cost
    if (itinerary.activities) {
      activitiesCost = itinerary.activities
        .filter(activity => activity.selected)
        .reduce((sum, activity) => sum + (activity.price || 0), 0);
    }

    // Calculate attractions cost
    if (itinerary.attractions) {
      attractionsCost = itinerary.attractions
        .filter(attraction => attraction.selected)
        .reduce((sum, attraction) => sum + (attraction.price || 0), 0);
    }

    const calculatedTotal = flightsCost + accommodationsCost + activitiesCost + attractionsCost;
    const total = itinerary.totalCost || calculatedTotal;

    return {
      flights: flightsCost > 0 ? flightsCost : undefined,
      accommodations: accommodationsCost > 0 ? accommodationsCost : undefined,
      activities: activitiesCost > 0 ? activitiesCost : undefined,
      attractions: attractionsCost > 0 ? attractionsCost : undefined,
      other: total > calculatedTotal ? total - calculatedTotal : undefined,
      total,
      currency: itinerary.currency || 'USD'
    };
  };

  const costBreakdown = itinerary.cost_breakdown || generateCostBreakdown();

  // Don't render if no cost information is available
  if (costBreakdown.total <= 0) {
    return null;
  }

  const costItems = [
    {
      label: 'Flights',
      amount: costBreakdown.flights,
      icon: '✈️',
      color: 'text-blue-600'
    },
    {
      label: 'Hotels',
      amount: costBreakdown.accommodations,
      icon: '🏨',
      color: 'text-green-600'
    },
    {
      label: 'Activities',
      amount: costBreakdown.activities,
      icon: '🎯',
      color: 'text-purple-600'
    },
    {
      label: 'Attractions',
      amount: costBreakdown.attractions,
      icon: '📍',
      color: 'text-orange-600'
    },
    {
      label: 'Other',
      amount: costBreakdown.other,
      icon: '💳',
      color: 'text-gray-600'
    }
  ].filter(item => item.amount && item.amount > 0);

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-secondary-900 mb-4">Cost Breakdown</h3>
      <div className="bg-white border border-secondary-200 rounded-lg p-6">
        {/* Cost Items */}
        <div className="space-y-4 mb-6">
          {costItems.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium text-secondary-900">{item.label}</span>
              </div>
              <span className={`font-semibold ${item.color}`}>
                {formatCurrency(item.amount!, costBreakdown.currency)}
              </span>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="border-t border-secondary-200 pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-lg">💰</span>
              <span className="text-lg font-bold text-secondary-900">Total Cost</span>
            </div>
            <span className="text-xl font-bold text-primary-600">
              {formatCurrency(costBreakdown.total, costBreakdown.currency)}
            </span>
          </div>
          {itinerary.travelerCount > 1 && (
            <div className="text-right mt-1">
              <span className="text-sm text-secondary-600">
                {formatCurrency(costBreakdown.total / itinerary.travelerCount, costBreakdown.currency)} per person
              </span>
            </div>
          )}
        </div>

        {/* Cost per day */}
        {itinerary.durationDays > 0 && (
          <div className="mt-3 text-right">
            <span className="text-sm text-secondary-600">
              {formatCurrency(costBreakdown.total / itinerary.durationDays, costBreakdown.currency)} per day
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CostBreakdown;