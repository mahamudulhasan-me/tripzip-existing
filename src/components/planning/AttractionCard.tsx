import React from 'react';
import { AttractionCardProps } from '../../types/itinerary';
import { formatDurationString } from '../../utils/formatters';
import PhotoGallery from './PhotoGallery';

const AttractionCard: React.FC<AttractionCardProps> = ({
  attraction,
  // onSelect,
  showBookingLink = true,
}) => {
  const isSelected = attraction.selected;

  const handleBookingClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (attraction.bookingLink) {
      window.open(attraction.bookingLink, '_blank', 'noopener,noreferrer');
    }
  };

  // const handleSelectClick = (e: React.MouseEvent) => {
  //   e.stopPropagation();
  //   onSelect?.(attraction.id);
  // };

  return (
    <div
      className={`border rounded-lg overflow-hidden transition-all duration-200 hover:shadow-md ${
        isSelected 
          ? 'border-primary-500 bg-primary-50 shadow-sm' 
          : 'border-secondary-200 hover:border-secondary-300'
      }`}
    >
      {/* Photo Gallery */}
      {attraction.pictures && attraction.pictures.length > 0 && (
        <div className="relative">
          <PhotoGallery
            photos={attraction.pictures}
            title={attraction.name}
            className="h-48"
          />
          {isSelected && (
            <div className="absolute top-3 right-3 bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium">
              Selected
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-secondary-900 text-lg mb-1">
              {attraction.name}
            </h3>
            
            {/* Rating */}
            {attraction.rating && (
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(attraction.rating!)
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm text-secondary-600 ml-2">
                    {attraction.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Select Button */}
          {/* <button
            onClick={handleSelectClick}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isSelected
                ? 'bg-primary-600 text-white'
                : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
            }`}
          >
            {isSelected ? 'Selected' : 'Select'}
          </button> */}
        </div>

        {/* Description */}
        {attraction.shortDescription && (
          <p className="text-secondary-600 text-sm mb-3 line-clamp-2">
            {attraction.shortDescription}
          </p>
        )}

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {/* Price */}
          {attraction.price && (
            <div className="flex items-center">
              <svg className="w-4 h-4 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <span className="text-sm text-secondary-900 font-medium">
                {attraction.price}
              </span>
            </div>
          )}

          {/* Duration */}
          {attraction.minimumDuration && (
            <div className="flex items-center">
              <svg className="w-4 h-4 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm text-secondary-600">
                {formatDurationString(attraction.minimumDuration)}
              </span>
            </div>
          )}

          {/* Location */}
          {attraction.location && (
            <div className="flex items-center col-span-2">
              <svg className="w-4 h-4 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-sm text-secondary-600 truncate">
                {attraction.location}
              </span>
            </div>
          )}

          {/* Date and Time */}
          {attraction.date && (
            <div className="flex items-center col-span-2">
              <svg className="w-4 h-4 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-sm text-secondary-600">
                {new Date(attraction.date).toLocaleDateString()}
                {attraction.time && ` at ${attraction.time}`}
              </span>
            </div>
          )}

          {/* Coordinates (for reference) */}
          {attraction.latitude && attraction.longitude && (
            <div className="flex items-center col-span-2">
              <svg className="w-4 h-4 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <a href={`https://www.google.com/maps?q=${attraction.latitude},${attraction.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:text-primary-700 hover:underline transition-colors"
              >
                View on Google Maps ({attraction.latitude.toFixed(4)},{' '}
                {attraction.longitude.toFixed(4)})
              </a>
            </div>
          )}
        </div>

        {/* Summary */}
        {attraction.summary && (
          <div className="mb-4">
            <p className="text-xs text-secondary-500 bg-secondary-50 p-2 rounded">
              {attraction.summary}
            </p>
          </div>
        )}

        {/* Booking Link */}
        {showBookingLink && attraction.bookingLink && (
          <button
            onClick={handleBookingClick}
            className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center justify-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Visit Attraction
          </button>
        )}
      </div>
    </div>
  );
};

export default AttractionCard;