import React from 'react';
import { ActivityCardProps } from '../../types/itinerary';
import { formatCurrency, formatDurationString, formatDateTime } from '../../utils/formatters';
import { SelectionIndicator, CTAButton, RatingDisplay } from '../../utils/visualIndicators';
import PhotoGallery from './PhotoGallery';

const ActivityCard: React.FC<ActivityCardProps> = ({
  activity,
  // onSelect,
  showBookingLink = true,
}) => {
  const isSelected = activity.selected;

  const handleBookingClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activity.bookingLink) {
      window.open(activity.bookingLink, '_blank', 'noopener,noreferrer');
    }
  };

  // const handleSelectClick = (e: React.MouseEvent) => {
  //   e.stopPropagation();
  //   onSelect?.(activity.id);
  // };

  return (
    <div
      className={`mobile-card overflow-hidden transition-all duration-200 hover:shadow-md relative ${
        isSelected 
          ? 'card-selected' 
          : 'card-available'
      }`}
    >
      {/* Selection Indicator */}
      <SelectionIndicator isSelected={isSelected} position="top-right" />
      {/* Photo Gallery */}
      {activity.pictures && activity.pictures.length > 0 && (
        <div className="relative">
          <PhotoGallery
            photos={activity.pictures}
            title=""
            className="mobile-padding"
          />
        </div>
      )}

      {/* Content */}
      <div className="mobile-padding">
        {/* Header */}
        <div className="responsive-flex-col mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-secondary-900 text-base sm:text-lg mb-1">
              {activity.name}
            </h3>
            
            {/* Rating */}
            {activity.rating && (
              <div className="mb-2">
                <RatingDisplay rating={activity.rating} size="md" showNumber={true} />
              </div>
            )}
          </div>

          {/* Select Button */}
          {/* <CTAButton
            onClick={handleSelectClick}
            variant={isSelected ? 'primary' : 'secondary'}
            size="sm"
            icon={
              isSelected ? (
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              )
            }
          >
            {isSelected ? 'Selected' : 'Select'}
          </CTAButton> */}
        </div>

        {/* Description */}
        {activity.shortDescription && (
          <p className="text-secondary-600 text-sm mb-3 line-clamp-2">
            {activity.shortDescription}
          </p>
        )}

        {/* Details Grid */}
        <div className="space-y-2 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4 mb-4">
          {/* Price */}
          {activity.price && (
            <div className="flex items-center bg-primary-50 rounded-lg px-2 py-1">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-primary-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <span className="text-xs sm:text-sm text-primary-900 font-bold">
                {formatCurrency(activity.price, activity.currency)}
              </span>
            </div>
          )}

          {/* Duration */}
          {activity.minimumDuration && (
            <div className="flex items-center">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-xs sm:text-sm text-secondary-600">
                {formatDurationString(activity.minimumDuration)}
              </span>
            </div>
          )}

          {/* Location */}
          {activity.location && (
            <div className="flex items-center sm:col-span-2">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-xs sm:text-sm text-secondary-600 truncate">
                {activity.location}
              </span>
            </div>
          )}

          {/* Date and Time */}
          {activity.date && (
            <div className="flex items-center sm:col-span-2 bg-secondary-50 rounded-lg px-2 py-1">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-xs sm:text-sm text-secondary-700 font-medium">
                {formatDateTime(activity.date)}
              </span>
            </div>
          )}
        </div>

        {/* Summary */}
        {activity.summary && (
          <div className="mb-4">
            <p className="text-xs text-secondary-500 bg-secondary-50 p-2 rounded">
              {activity.summary}
            </p>
          </div>
        )}

        {/* Booking Link */}
        {showBookingLink && activity.bookingLink && (
          <CTAButton
            onClick={handleBookingClick}
            variant="success"
            size="md"
            className="w-full"
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            }
          >
            Book Activity
          </CTAButton>
        )}
      </div>
    </div>
  );
};

export default ActivityCard;