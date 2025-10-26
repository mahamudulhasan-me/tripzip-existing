import React, { useState } from 'react';
import FlightCard from './FlightCard';
import { FlightData } from '../../types/itinerary';

interface FlightsTabProps {
  flights: FlightData[];
  onSelect: (flightId: string) => void;
}

const FlightsTab: React.FC<FlightsTabProps> = ({ flights, onSelect }) => {
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'departure'>('departure');
  const [filterBy, setFilterBy] = useState<'all' | 'direct' | 'stops'>('all');

  if (!flights || flights.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 text-secondary-400">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-secondary-900 mb-2">No flights available</h3>
        <p className="text-secondary-600">Flight options will appear here once available.</p>
      </div>
    );
  }

  // Filter flights
  const filteredFlights = flights.filter(flight => {
    switch (filterBy) {
      case 'direct':
        return flight.stops === 0;
      case 'stops':
        return flight.stops > 0;
      default:
        return true;
    }
  });

  // Sort flights
  const sortedFlights = [...filteredFlights].sort((a, b) => {
    switch (sortBy) {
      case 'price':
        return a.price - b.price;
      case 'duration':
        // Convert duration string to minutes for comparison
        const getDurationMinutes = (duration: string) => {
          const match = duration.match(/(\d+)h\s*(\d+)?m?/);
          if (match) {
            const hours = parseInt(match[1]) || 0;
            const minutes = parseInt(match[2]) || 0;
            return hours * 60 + minutes;
          }
          return 0;
        };
        return getDurationMinutes(a.duration) - getDurationMinutes(b.duration);
      case 'departure':
        return new Date(a.departureDate).getTime() - new Date(b.departureDate).getTime();
      default:
        return 0;
    }
  });

  const selectedFlights = sortedFlights.filter(flight => flight.selected);
  const availableFlights = sortedFlights.filter(flight => !flight.selected);

  return (
    <div>
      {/* Header with filters and sorting */}
      <div className="responsive-flex-col mb-4 sm:mb-6">
        <div className="flex items-center space-x-2 flex-wrap">
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
          <h2 className="responsive-subheading text-secondary-900">Flight Options</h2>
          <span className="text-xs sm:text-sm text-secondary-500 bg-secondary-100 px-2 py-1 rounded-full">
            {filteredFlights.length} available
          </span>
        </div>

        <div className="responsive-flex-wrap">
          {/* Filter dropdown */}
          <div className="flex items-center space-x-2">
            <label className="text-xs sm:text-sm font-medium text-secondary-700">Filter:</label>
            <select
              value={filterBy}
              onChange={e => setFilterBy(e.target.value as 'all' | 'direct' | 'stops')}
              className="text-xs sm:text-sm border border-secondary-300 rounded-md px-2 sm:px-3 py-1 focus-visible"
            >
              <option value="all">All flights</option>
              <option value="direct">Direct only</option>
              <option value="stops">With stops</option>
            </select>
          </div>

          {/* Sort dropdown */}
          <div className="flex items-center space-x-2">
            <label className="text-xs sm:text-sm font-medium text-secondary-700">Sort by:</label>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'price' | 'duration' | 'departure')}
              className="text-xs sm:text-sm border border-secondary-300 rounded-md px-2 sm:px-3 py-1 focus-visible"
            >
              <option value="price">Price</option>
              <option value="duration">Duration</option>
              <option value="departure">Departure time</option>
            </select>
          </div>
        </div>
      </div>

      {/* Selected flights section */}
      {selectedFlights.length > 0 && (
        <div className="mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-medium text-secondary-900 mb-4 flex items-center">
            <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Selected Flights ({selectedFlights.length})
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {selectedFlights.map(flight => (
              <FlightCard
                key={flight.id}
                flight={flight}
                onSelect={onSelect}
                showBookingLink={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Available flights section */}
      {availableFlights.length > 0 && (
        <div>
          <h3 className="text-base sm:text-lg font-medium text-secondary-900 mb-4">
            Available Flights ({availableFlights.length})
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {availableFlights.map(flight => (
              <FlightCard
                key={flight.id}
                flight={flight}
                onSelect={onSelect}
                showBookingLink={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* No flights message */}
      {filteredFlights.length === 0 && (
        <div className="text-center py-8">
          <p className="text-secondary-600">No flights match the current filters.</p>
          <button
            onClick={() => setFilterBy('all')}
            className="mt-2 text-primary-600 hover:text-primary-700 font-medium"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};

export default FlightsTab;
