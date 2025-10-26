import React from 'react';
import { DayHeaderProps } from '../../types/itinerary';

const DayHeader: React.FC<DayHeaderProps> = ({ day, dayNumber }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-gradient-to-r from-primary-50 to-primary-100 border border-primary-200 rounded-lg p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-4 md:mb-0">
          <div className="flex items-center space-x-3 mb-2">
            <div>
              <h2 className="text-2xl font-bold text-secondary-900">
                Day {dayNumber}
              </h2>
              <p className="text-primary-700 font-medium">
                {formatDate(day.date)}
              </p>
              {day.dayDescription && (
                <p className="text-secondary-600 text-sm mt-1 max-w-md">
                  {day.dayDescription}
                </p>
              )}
              {day.location && (
              <div className="flex items-center text-secondary-700 mt-2">
                <svg className="w-5 h-5 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                <span className="font-medium">{day.location}</span>
              </div>
            )}

            </div>


          </div>
          
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Activity Count */}
          {day.activities && day.activities.length > 0 && (
            <div className="bg-white rounded-lg px-4 py-3 border border-primary-200">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
                <div>
                  <div className="text-sm text-secondary-600">Activities</div>
                  <div className="font-bold text-secondary-900">{day.activities?.length || 0}</div>
                </div>
              </div>
            </div>
          )}

          {/* Transportation */}
          {day.attractions && day.attractions.length > 0 && (
            <div className="bg-white rounded-lg px-4 py-3 border border-primary-200">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div className="text-sm text-secondary-600">Attractions</div>
                  <div className="font-bold text-secondary-900">
                    {day.attractions?.length || 0}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DayHeader;