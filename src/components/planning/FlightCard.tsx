import React from 'react';
import { formatCurrency, formatDurationString, formatTime, formatDate } from '../../utils/formatters';
import { FlightCardProps, LayoverDetail } from '../../types/itinerary';
import { SelectionIndicator, CTAButton } from '../../utils/visualIndicators';

const FlightCard: React.FC<FlightCardProps> = ({ flight, showBookingLink = true }) => {
  const isSelected = flight.selected;

  const formatFlightTime = (dateTimeString: string) => {
    return formatTime(dateTimeString);
  };

  const formatFlightDate = (dateTimeString: string) => {
    return formatDate(dateTimeString);
  };

  const handleBookingClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (flight.bookingLink) {
      window.open(flight.bookingLink, '_blank', 'noopener,noreferrer');
    }
  };

  const renderLayoverVisualization = () => {
    if (!flight.layoverDetails || flight.layoverDetails.length === 0) {
      return null;
    }

    return (
      <div className="mt-3 p-3 bg-secondary-50 rounded-lg">
        <h4 className="text-sm font-medium text-secondary-700 mb-2">
          Layovers ({flight.layoverDetails.length})
        </h4>
        <div className="space-y-2">
          {flight.layoverDetails.map((layover: LayoverDetail, index: number) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                <span className="font-medium text-secondary-900">{layover.airport}</span>
                {layover.city && <span className="text-secondary-600">({layover.city})</span>}
              </div>
              <span className="text-secondary-600">{formatDurationString(layover.duration)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderFlightRoute = () => {
    return (
      <div className="mb-4">
        {/* Mobile Layout - Stacked */}
        <div className="block sm:hidden space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-center flex-1">
              <div className="text-base font-bold text-secondary-900">{flight.origin}</div>
              <div className="text-xs text-secondary-600">{formatFlightTime(flight.departureDate)}</div>
              <div className="text-xs text-secondary-500">{formatFlightDate(flight.departureDate)}</div>
            </div>
            <div className="mx-4 flex flex-col items-center">
              <svg className="w-5 h-5 text-primary-600 mb-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
              {flight.stops > 0 && (
                <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                  {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                </span>
              )}
            </div>
            <div className="text-center flex-1">
              <div className="text-base font-bold text-secondary-900">{flight.destination}</div>
              <div className="text-xs text-secondary-600">{formatFlightTime(flight.arrivalDate)}</div>
              <div className="text-xs text-secondary-500">{formatFlightDate(flight.arrivalDate)}</div>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Horizontal */}
        <div className="hidden sm:flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            {/* Origin */}
            <div className="text-center">
              <div className="text-lg font-bold text-secondary-900">{flight.origin}</div>
              <div className="text-sm text-secondary-600">{formatFlightTime(flight.departureDate)}</div>
              <div className="text-xs text-secondary-500">{formatFlightDate(flight.departureDate)}</div>
            </div>

            {/* Flight path visualization */}
            <div className="flex-1 flex items-center justify-center relative">
              <div className="flex items-center w-full">
                <div className="flex-1 h-0.5 bg-secondary-300"></div>
                <div className="mx-2 p-1 bg-primary-100 rounded-full">
                  <svg className="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                  </svg>
                </div>
                <div className="flex-1 h-0.5 bg-secondary-300"></div>
              </div>
              {flight.stops > 0 && (
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2">
                  <span className="text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                    {flight.stops} stop{flight.stops > 1 ? 's' : ''}
                  </span>
                </div>
              )}
            </div>

            {/* Destination */}
            <div className="text-center">
              <div className="text-lg font-bold text-secondary-900">{flight.destination}</div>
              <div className="text-sm text-secondary-600">{formatFlightTime(flight.arrivalDate)}</div>
              <div className="text-xs text-secondary-500">{formatFlightDate(flight.arrivalDate)}</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`mobile-card transition-all duration-200 hover:shadow-md relative ${
        isSelected
          ? 'card-selected'
          : 'card-available'
      }`}
    >
      {/* Selection Indicator */}
      <SelectionIndicator isSelected={isSelected} position="top-right" />
      {/* Flight Header */}
      <div className="responsive-flex-col mb-4">
        <div className="flex items-center space-x-2 sm:space-x-3 flex-wrap">
          <div className="flex items-center space-x-2">
            <span className="text-base sm:text-lg font-semibold text-secondary-900">{flight.airline}</span>
            <span className="text-xs sm:text-sm text-secondary-600 bg-secondary-100 px-2 py-1 rounded">
              {flight.flightNumber}
            </span>
          </div>
          {flight.cabinClass && (
            <span className="text-xs sm:text-sm text-primary-600 bg-primary-100 px-2 py-1 rounded">
              {flight.cabinClass}
            </span>
          )}
        </div>

        <div className="text-right sm:text-left">
          <div className="cost-highlight">
            <div className="cost-total">
              {formatCurrency(flight.price, flight.currency)}
            </div>
            <div className="text-xs sm:text-sm text-primary-600 font-medium flex items-center justify-end sm:justify-start">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatDurationString(flight.duration)}
            </div>
          </div>
        </div>
      </div>

      {/* Flight Route */}
      {renderFlightRoute()}

      {/* Layover Information */}
      {renderLayoverVisualization()}

      {/* Flight Summary */}
      {flight.summary && (
        <div className="mt-4 p-3 bg-secondary-50 rounded-lg">
          <p className="text-sm text-secondary-700">{flight.summary}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-4 sm:mt-6 pt-4 border-t border-secondary-200">
        <div className="responsive-flex-col">
          {/* <CTAButton
            onClick={() => onSelect(flight.id)}
            variant={isSelected ? 'primary' : 'secondary'}
            size="md"
            className="flex-1 sm:flex-none"
            icon={
              isSelected ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              )
            }
          >
            {isSelected ? 'Selected' : 'Select Flight'}
          </CTAButton> */}

          {showBookingLink && flight.bookingLink && (
            <CTAButton
              onClick={handleBookingClick}
              variant="success"
              size="md"
              className="flex-1 sm:flex-none"
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              }
            >
              Book Now
            </CTAButton>
          )}
        </div>
      </div>
    </div>
  );
};

export default FlightCard;
