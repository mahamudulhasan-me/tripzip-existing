import React, { useState } from 'react';
import { EnhancedItineraryData } from '../../types/itinerary';
import DayHeader from './DayHeader';
import WeatherCard from './WeatherCard';
import ActivityList from './ActivityList';
import TipsSection from './TipsSection';
import FlightCard from './FlightCard';
import AccommodationCard from './AccommodationCard';

interface DayDetailTabProps {
  itinerary: EnhancedItineraryData;
  planId: string;
  onActivitySelect?: (activityId: string) => void;
  onAttractionSelect?: (attractionId: string) => void;
  onFlightSelect?: (flightId: string) => void;
  onAccommodationSelect?: (accommodationId: string) => void;
}

const DayDetailTab: React.FC<DayDetailTabProps> = ({
  itinerary,
  planId,
  onActivitySelect,
  onAttractionSelect,
  onFlightSelect,
  onAccommodationSelect,
}) => {
  const [selectedDay, setSelectedDay] = useState(0);

  if (!itinerary.days || itinerary.days.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-secondary-400 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9a2 2 0 012-2h3z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-secondary-900 mb-2">No Daily Schedule Available</h3>
        <p className="text-secondary-600">
          Daily itinerary details are not available for this trip.
        </p>
      </div>
    );
  }

  const currentDay = itinerary.days[selectedDay];

  return (
    <div className="space-y-6">
      {/* Day Selector Navigation */}
      <div className="bg-white border border-secondary-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4">Select Day</h3>
        <div className="flex flex-wrap gap-2">
          {itinerary.days.map((day, index) => (
            <button
              key={day.dayNumber}
              onClick={() => setSelectedDay(index)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedDay === index
                  ? 'bg-primary-600 text-white'
                  : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
              }`}
            >
              <div className="text-center">
                <div className="font-semibold">Day {day.dayNumber}</div>
                <div className="text-xs opacity-75">
                  {new Date(day.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Day Content */}
      {currentDay && (
        <div className="space-y-6">
          {/* Day Header - Full Width */}
          <DayHeader day={currentDay} dayNumber={currentDay.dayNumber} />

          {/* Weather Card - Full Width */}
          {currentDay.weatherForecast && (
            <WeatherCard
              weather={currentDay.weatherForecast}
              date={currentDay.date}
              location={currentDay.location}
            />
          )}

          {(() => {
            // Dynamic content organization based on available sections
            const hasFlights = currentDay.flights && currentDay.flights.length > 0;
            const hasAccommodations = currentDay.accommodations && currentDay.accommodations.length > 0;
            const hasTips = currentDay.tips && currentDay.tips.length > 0;
            
            // If we have both flights and accommodations, use two columns
            if (hasFlights && hasAccommodations) {
              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-6">
                    {/* Flights Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                        Flights ({currentDay.flights.length})
                      </h3>
                      <div className="space-y-4">
                        {currentDay.flights.map((flight) => (
                          <FlightCard
                            key={flight.id}
                            flight={flight}
                            onSelect={onFlightSelect || (() => {})}
                            showBookingLink={true}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Activities List */}
                    <ActivityList
                      day={currentDay}
                      planId={planId}
                      onActivitySelect={onActivitySelect}
                      onAttractionSelect={onAttractionSelect}
                    />
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    {/* Accommodations Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        Accommodations ({currentDay.accommodations.length})
                      </h3>
                      <div className="space-y-4">
                        {currentDay.accommodations.map((accommodation) => (
                          <AccommodationCard
                            key={accommodation.id}
                            accommodation={accommodation}
                            onSelect={onAccommodationSelect || (() => {})}
                            showBookingLink={true}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Tips Section */}
                    {hasTips && (
                      <TipsSection tips={currentDay.tips} location={currentDay.location} />
                    )}
                  </div>
                </div>
              );
            }
            
            // If we have flights but no accommodations, put tips in right column
            if (hasFlights && !hasAccommodations && hasTips) {
              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-6">
                    {/* Flights Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                        Flights ({currentDay.flights.length})
                      </h3>
                      <div className="space-y-4">
                        {currentDay.flights.map((flight) => (
                          <FlightCard
                            key={flight.id}
                            flight={flight}
                            onSelect={onFlightSelect || (() => {})}
                            showBookingLink={true}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Activities List */}
                    <ActivityList
                      day={currentDay}
                      planId={planId}
                      onActivitySelect={onActivitySelect}
                      onAttractionSelect={onAttractionSelect}
                    />
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    {/* Tips Section */}
                    <TipsSection tips={currentDay.tips} location={currentDay.location} />
                  </div>
                </div>
              );
            }
            
            // If we have accommodations but no flights, put activities in right column
            if (!hasFlights && hasAccommodations) {
              return (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-6">
                    {/* Accommodations Section */}
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
                        <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        Accommodations ({currentDay.accommodations.length})
                      </h3>
                      <div className="space-y-4">
                        {currentDay.accommodations.map((accommodation) => (
                          <AccommodationCard
                            key={accommodation.id}
                            accommodation={accommodation}
                            onSelect={onAccommodationSelect || (() => {})}
                            showBookingLink={true}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    {/* Activities List */}
                    <ActivityList
                      day={currentDay}
                      planId={planId}
                      onActivitySelect={onActivitySelect}
                      onAttractionSelect={onAttractionSelect}
                    />
                    
                    {/* Tips Section */}
                    {hasTips && (
                      <TipsSection tips={currentDay.tips} location={currentDay.location} />
                    )}
                  </div>
                </div>
              );
            }
            
            // Default: single column layout for cases with limited content
            return (
              <div className="space-y-6">
                {/* Flights Section */}
                {hasFlights && (
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                      </svg>
                      Flights ({currentDay.flights.length})
                    </h3>
                    <div className="space-y-4">
                      {currentDay.flights.map((flight) => (
                        <FlightCard
                          key={flight.id}
                          flight={flight}
                          onSelect={onFlightSelect || (() => {})}
                          showBookingLink={true}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Accommodations Section */}
                {hasAccommodations && (
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
                      <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                      Accommodations ({currentDay.accommodations.length})
                    </h3>
                    <div className="space-y-4">
                      {currentDay.accommodations.map((accommodation) => (
                        <AccommodationCard
                          key={accommodation.id}
                          accommodation={accommodation}
                          onSelect={onAccommodationSelect || (() => {})}
                          showBookingLink={true}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Activities List */}
                <ActivityList
                  day={currentDay}
                  planId={planId}
                  onActivitySelect={onActivitySelect}
                  onAttractionSelect={onAttractionSelect}
                />

                {/* Tips Section */}
                {hasTips && (
                  <TipsSection tips={currentDay.tips} location={currentDay.location} />
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default DayDetailTab;
