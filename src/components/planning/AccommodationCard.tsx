import React, { useState } from 'react';
// import { calculateNights } from '../../utils/formatters';
import { AccommodationCardProps } from '../../types/itinerary';
import { SelectionIndicator, CTAButton, RatingDisplay, CostBreakdown } from '../../utils/visualIndicators';
import PhotoGallery from './PhotoGallery';

const AccommodationCard: React.FC<AccommodationCardProps> = ({
  accommodation,
  showBookingLink = true,
}) => {
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [showAllNotes, setShowAllNotes] = useState(false);
  const isSelected = accommodation.selected;

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return dateString;
    }
  };

  const handleBookingClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (accommodation.bookingLink) {
      window.open(accommodation.bookingLink, '_blank', 'noopener,noreferrer');
    }
  };



  const getAmenityIcon = (amenity: string) => {
    const amenityLower = amenity.toLowerCase();
    if (amenityLower.includes('wifi') || amenityLower.includes('internet')) {
      return (
        <svg
          className="w-4 h-4 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"
          />
        </svg>
      );
    }
    if (amenityLower.includes('pool') || amenityLower.includes('swimming')) {
      return (
        <svg
          className="w-4 h-4 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      );
    }
    if (amenityLower.includes('gym') || amenityLower.includes('fitness')) {
      return (
        <svg
          className="w-4 h-4 text-orange-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      );
    }
    if (amenityLower.includes('parking')) {
      return (
        <svg
          className="w-4 h-4 text-gray-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"
          />
        </svg>
      );
    }
    if (amenityLower.includes('restaurant') || amenityLower.includes('dining')) {
      return (
        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      );
    }
    if (amenityLower.includes('spa') || amenityLower.includes('wellness')) {
      return (
        <svg
          className="w-4 h-4 text-purple-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      );
    }
    if (amenityLower.includes('air conditioning') || amenityLower.includes('ac')) {
      return (
        <svg
          className="w-4 h-4 text-cyan-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V1m0 18v2m-4-8h18M3 7h4"
          />
        </svg>
      );
    }
    // Default icon
    return (
      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    );
  };

  const renderAmenities = () => {
    if (!accommodation.amenities) return null;

    const amenitiesList = accommodation.amenities
      .split(',')
      .map(a => a.trim())
      .filter(Boolean);
    if (amenitiesList.length === 0) return null;

    const displayAmenities = showAllAmenities ? amenitiesList : amenitiesList.slice(0, 8);
    const hasMore = amenitiesList.length > 8;

    return (
      <div className="mt-4">
        <h4 className="text-sm font-medium text-secondary-700 mb-3 flex items-center">
          <svg
            className="w-4 h-4 mr-2 text-secondary-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          Amenities
        </h4>
        <div className="responsive-grid-1-2">
          {displayAmenities.map((amenity, index) => (
            <div
              key={index}
              className="flex items-center space-x-2 sm:space-x-3 text-xs sm:text-sm text-secondary-700 bg-secondary-50 rounded-lg p-2"
            >
              {getAmenityIcon(amenity)}
              <span className="font-medium truncate">{amenity}</span>
            </div>
          ))}
        </div>
        {hasMore && (
          <button
            onClick={() => setShowAllAmenities(!showAllAmenities)}
            className="mt-3 text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
          >
            <span>
              {showAllAmenities ? 'Show less' : `Show ${amenitiesList.length - 8} more amenities`}
            </span>
            <svg
              className={`w-4 h-4 transition-transform ${showAllAmenities ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        )}
      </div>
    );
  };

  const renderNotes = () => {
    if (!accommodation.notes || accommodation.notes.length === 0) return null;

    const displayNotes = showAllNotes ? accommodation.notes : accommodation.notes.slice(0, 2);
    const hasMore = accommodation.notes.length > 2;

    return (
      <div className="mt-4">
        <h4 className="text-sm font-medium text-secondary-700 mb-2">Additional Information</h4>
        <div className="space-y-2">
          {displayNotes.map((note, index) => (
            <div key={index} className="flex items-start space-x-2 text-sm text-secondary-600">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0 mt-2"></div>
              <span>{note}</span>
            </div>
          ))}
        </div>
        {hasMore && (
          <button
            onClick={() => setShowAllNotes(!showAllNotes)}
            className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
          >
            {showAllNotes ? 'Show less' : `Show ${accommodation.notes.length - 2} more notes`}
          </button>
        )}
      </div>
    );
  };

  return (
    <div
      className={`relative border rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg ${
        isSelected
          ? 'card-selected'
          : 'card-available'
      }`}
    >
      {/* Selection Indicator */}
      <SelectionIndicator isSelected={isSelected} position="top-right" />

      {/* Photo Gallery */}
      {accommodation.photos && accommodation.photos.length > 0 && (
        <div className="relative">
          <PhotoGallery photos={accommodation.photos} title="" className="mobile-padding" />
          {accommodation.category && (
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
              <span className="bg-white/90 backdrop-blur-sm text-secondary-700 px-2 sm:px-3 py-1 rounded-full text-xs font-semibold shadow-sm">
                {accommodation.category}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="mobile-padding">
        {/* Header */}
        <div className="responsive-flex-col mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 sm:space-x-3 mb-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-semibold text-secondary-900">{accommodation.name}</h3>
              {accommodation.category && !accommodation.photos?.length && (
                <span className="bg-secondary-100 text-secondary-700 px-2 py-1 rounded-full text-xs font-medium">
                  {accommodation.category}
                </span>
              )}
            </div>

            {accommodation.rating && (
              <RatingDisplay rating={accommodation.rating} size="md" showNumber={true} />
            )}

            {(accommodation.address || accommodation.location) && (
              <div className="mt-2 space-y-1">
                {accommodation.address && (
                  <div className="flex items-center space-x-2 text-sm text-secondary-600">
                    <svg
                      className="w-4 h-4 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <span>{accommodation.address}</span>
                  </div>
                )}
                {accommodation.location && accommodation.location !== accommodation.address && (
                  <div className="flex items-center space-x-2 text-sm text-secondary-600">
                    <svg
                      className="w-4 h-4 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                      />
                    </svg>
                    <span>{accommodation.location}</span>
                  </div>
                )}
                {accommodation.latitude && accommodation.longitude && (
                  <div className="flex items-center space-x-2 text-xs text-secondary-500">
                    <svg
                      className="w-3 h-3 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <a
                      href={`https://www.google.com/maps?q=${accommodation.latitude},${accommodation.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 hover:underline transition-colors"
                    >
                      View on Google Maps ({accommodation.latitude.toFixed(4)},{' '}
                      {accommodation.longitude.toFixed(4)})
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="text-right sm:ml-4 mt-3 sm:mt-0">
            <CostBreakdown
              costs={{
                'Per Night': accommodation.ratePerNight,
                ['Total Price']: accommodation.totalPrice,
              }}
              currency={accommodation.currency}
              showTotal={false}
              className="text-right"
            />
          </div>
        </div>

        {/* Check-in/Check-out Dates */}
        <div className="mb-4 p-3 sm:p-4 bg-gradient-to-r from-secondary-50 to-secondary-100 border border-secondary-200 rounded-lg">
          {/* Mobile Layout - Stacked */}
          <div className="block sm:hidden space-y-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <svg
                  className="w-4 h-4 text-green-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                <div className="text-xs text-secondary-500 uppercase tracking-wide font-semibold">
                  Check-in
                </div>
              </div>
              <div className="text-base font-bold text-secondary-900">
                {formatDate(accommodation.checkInDate)}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xs text-secondary-500 font-medium mb-2">
                {(() => {
                  const checkIn = new Date(accommodation.checkInDate);
                  const checkOut = new Date(accommodation.checkOutDate);
                  const nights = Math.ceil(
                    (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
                  );
                  return `${nights} night${nights !== 1 ? 's' : ''}`;
                })()}
              </div>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <svg
                  className="w-4 h-4 text-red-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <div className="text-xs text-secondary-500 uppercase tracking-wide font-semibold">
                  Check-out
                </div>
              </div>
              <div className="text-base font-bold text-secondary-900">
                {formatDate(accommodation.checkOutDate)}
              </div>
            </div>
          </div>

          {/* Desktop Layout - Horizontal */}
          <div className="hidden sm:flex items-center justify-between">
            <div className="text-center flex-1">
              <div className="flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-green-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                  />
                </svg>
                <div className="text-xs text-secondary-500 uppercase tracking-wide font-semibold">
                  Check-in
                </div>
              </div>
              <div className="text-lg font-bold text-secondary-900">
                {formatDate(accommodation.checkInDate)}
              </div>
              <div className="text-xs text-secondary-600 mt-1">
                {new Date(accommodation.checkInDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>

            <div className="flex flex-col items-center mx-6">
              <div className="flex items-center space-x-2 text-secondary-400 mb-2">
                <div className="w-8 h-0.5 bg-secondary-300"></div>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
                <div className="w-8 h-0.5 bg-secondary-300"></div>
              </div>
              <div className="text-xs text-secondary-500 font-medium">
                {(() => {
                  const checkIn = new Date(accommodation.checkInDate);
                  const checkOut = new Date(accommodation.checkOutDate);
                  const nights = Math.ceil(
                    (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24)
                  );
                  return `${nights} night${nights !== 1 ? 's' : ''}`;
                })()}
              </div>
            </div>

            <div className="text-center flex-1">
              <div className="flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-red-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <div className="text-xs text-secondary-500 uppercase tracking-wide font-semibold">
                  Check-out
                </div>
              </div>
              <div className="text-lg font-bold text-secondary-900">
                {formatDate(accommodation.checkOutDate)}
              </div>
              <div className="text-xs text-secondary-600 mt-1">
                {new Date(accommodation.checkOutDate).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Room Details */}
        {(accommodation.roomDescription || accommodation.roomBedType || accommodation.roomBeds) && (
          <div className="mb-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
            <h4 className="text-sm font-medium text-blue-900 mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z"
                />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 15h8" />
              </svg>
              Room Details
            </h4>
            {accommodation.roomDescription && (
              <p className="text-sm text-blue-800 mb-3 leading-relaxed">
                {accommodation.roomDescription}
              </p>
            )}
            {(accommodation.roomBedType || accommodation.roomBeds) && (
              <div className="grid grid-cols-2 gap-3">
                {accommodation.roomBedType && (
                  <div className="flex items-center space-x-2 text-sm text-blue-700 bg-blue-100 rounded-lg p-2">
                    <svg
                      className="w-4 h-4 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2 2z"
                      />
                    </svg>
                    <div>
                      <span className="font-medium">Bed Type</span>
                      <div className="text-xs">{accommodation.roomBedType}</div>
                    </div>
                  </div>
                )}
                {accommodation.roomBeds && (
                  <div className="flex items-center space-x-2 text-sm text-blue-700 bg-blue-100 rounded-lg p-2">
                    <svg
                      className="w-4 h-4 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2"
                      />
                    </svg>
                    <div>
                      <span className="font-medium">Number of Beds</span>
                      <div className="text-xs">{accommodation.roomBeds}</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Amenities */}
        {renderAmenities()}

        {/* Additional Notes */}
        {renderNotes()}

        {/* Refund Policy */}
        {accommodation.refundPolicy && (
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
            <h4 className="text-sm font-medium text-yellow-900 mb-1">Refund Policy</h4>
            <p className="text-sm text-yellow-800">{accommodation.refundPolicy}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-4 sm:mt-6 pt-4 border-t border-secondary-200">
          <div className="responsive-flex-col mb-3">
            {/* <CTAButton
              onClick={() => onSelect(accommodation.id)}
              variant={isSelected ? 'primary' : 'secondary'}
              size="lg"
              className="flex-1 sm:flex-none"
              icon={
                isSelected ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                )
              }
            >
              {isSelected ? 'Selected' : 'Select Hotel'}
            </CTAButton> */}

            {showBookingLink && accommodation.bookingLink && (
              <CTAButton
                onClick={handleBookingClick}
                variant="success"
                size="lg"
                className="flex-1 sm:flex-none"
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

          {/* Selection Status Indicator */}
          {isSelected && (
            <div className="flex items-center justify-center p-2 bg-primary-50 border border-primary-200 rounded-lg">
              <svg
                className="w-4 h-4 text-primary-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="text-sm font-medium text-primary-700">
                This accommodation is selected for your trip
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccommodationCard;
