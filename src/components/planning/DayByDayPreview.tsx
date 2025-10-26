import React from 'react';
import { formatDate } from '../../utils/formatters';
import { EnhancedItineraryData, DayData } from '../../types/itinerary';

interface DayByDayPreviewProps {
  itinerary: EnhancedItineraryData;
}

const DayByDayPreview: React.FC<DayByDayPreviewProps> = ({ itinerary }) => {
  if (!itinerary.days || itinerary.days.length === 0) {
    return (
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4">Daily Schedule</h3>
        <div className="text-center py-8 bg-secondary-50 rounded-lg border border-secondary-200">
          <div className="w-12 h-12 bg-secondary-200 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg
              className="w-6 h-6 text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
          <p className="text-secondary-600 font-medium">Detailed schedule coming soon</p>
          <p className="text-sm text-secondary-500 mt-1">
            Your daily itinerary is being finalized
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-secondary-900 mb-4">Daily Schedule Preview</h3>
      <div className="space-y-4">
        {itinerary.days.slice(0, 3).map((day: DayData, index: number) => (
          <div
            key={index}
            className="bg-white border border-secondary-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start space-x-4">
              {/* Day Number */}
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary-600 font-bold text-sm">{day.dayNumber}</span>
                </div>
              </div>

              {/* Day Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-semibold text-secondary-900">
                    Day {day.dayNumber}
                  </h4>
                  {day.date && (
                    <span className="text-sm text-secondary-600">
                      {formatDate(day.date)}
                    </span>
                  )}
                </div>

                {/* Location */}
                {day.location && (
                  <div className="flex items-center space-x-1 mb-2">
                    <svg
                      className="w-4 h-4 text-secondary-400"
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
                    <span className="text-sm text-secondary-600">{day.location}</span>
                  </div>
                )}

                {/* Activities Preview */}
                <div className="flex items-center space-x-4 text-sm text-secondary-600">
                  {day.activities && day.activities.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <span>🎯</span>
                      <span>{day.activities.length} activities</span>
                    </div>
                  )}
                  {day.attractions && day.attractions.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <span>📍</span>
                      <span>{day.attractions.length} attractions</span>
                    </div>
                  )}
                  {day.accommodations && day.accommodations.length > 0 && (
                    <div className="flex items-center space-x-1">
                      <span>🏨</span>
                      <span>{day.accommodations.length} hotels</span>
                    </div>
                  )}
                </div>

                {/* Weather Preview */}
                {day.weatherForecast && typeof day.weatherForecast === 'object' && (
                  <div className="mt-2 flex items-center space-x-2 text-sm text-secondary-600">
                    <span>🌤️</span>
                    <span>
                      {day.weatherForecast.temperatureHigh}°/{day.weatherForecast.temperatureLow}° - {day.weatherForecast.condition}
                    </span>
                  </div>
                )}

                {/* Tips Preview */}
                {day.tips && day.tips.length > 0 && (
                  <div className="mt-2 text-sm text-secondary-600">
                    <span className="inline-flex items-center space-x-1">
                      <span>💡</span>
                      <span>{day.tips.length} travel tips available</span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Show more indicator */}
        {itinerary.days.length > 3 && (
          <div className="text-center py-4">
            <div className="inline-flex items-center space-x-2 text-sm text-secondary-600 bg-secondary-50 px-4 py-2 rounded-full">
              <span>And {itinerary.days.length - 3} more days...</span>
              <svg
                className="w-4 h-4"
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
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DayByDayPreview;