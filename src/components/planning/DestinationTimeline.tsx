import React from 'react';
import { DestinationTimelineProps } from '../../types/itinerary';
import { formatDate } from '../../utils/formatters';

const DestinationTimeline: React.FC<DestinationTimelineProps> = ({
  destinations,
  startDate,
  endDate,
  durationDays,
}) => {
  // Calculate days per destination (simplified distribution)
  const daysPerDestination = destinations.length > 0 
    ? Math.floor(durationDays / destinations.length)
    : durationDays;
  
  const remainingDays = durationDays - (daysPerDestination * destinations.length);

  // Create timeline items
  const timelineItems = destinations.map((destination, index) => {
    const extraDay = index < remainingDays ? 1 : 0;
    const days = daysPerDestination + extraDay;
    
    return {
      destination,
      days,
      isLast: index === destinations.length - 1,
    };
  });

  // If no specific destinations, show a single item
  if (destinations.length === 0) {
    timelineItems.push({
      destination: 'Your Destination',
      days: durationDays,
      isLast: true,
    });
  }

  return (
    <div className="bg-white p-0">
      <div className="flex items-center mb-6">
        <svg className="w-6 h-6 text-primary-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-1.447-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-900">Trip Timeline</h3>
      </div>

      {/* Trip duration overview */}
      <div className="mb-6 p-4 bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-700">Trip Duration</p>
            <p className="text-2xl font-bold text-primary-600">
              {durationDays} {durationDays === 1 ? 'Day' : 'Days'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">{formatDate(startDate)}</p>
            <div className="flex items-center my-1">
              <div className="w-8 h-px bg-gray-400"></div>
              <svg className="w-4 h-4 text-gray-400 mx-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <div className="w-8 h-px bg-gray-400"></div>
            </div>
            <p className="text-sm text-gray-600">{formatDate(endDate)}</p>
          </div>
        </div>
      </div>

      {/* Destination timeline */}
      <div className="space-y-4">
        {timelineItems.map((item, index) => (
          <div key={index} className="relative">
            {/* Timeline connector */}
            {!item.isLast && (
              <div className="absolute left-6 top-12 w-px h-8 bg-gray-300"></div>
            )}
            
            <div className="flex items-start space-x-4">
              {/* Timeline dot */}
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
              </div>
              
              {/* Destination info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-semibold text-gray-900 truncate">
                    {item.destination}
                  </h4>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{item.days} {item.days === 1 ? 'day' : 'days'}</span>
                  </div>
                </div>
                
                {/* Destination details */}
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Destination {index + 1}
                  </span>
                  
                  {index === 0 && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                      </svg>
                      Trip Start
                    </span>
                  )}
                  
                  {item.isLast && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                      Trip End
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Timeline summary */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">{destinations.length || 1}</div>
            <div className="text-sm text-gray-600">
              {destinations.length === 1 ? 'Destination' : 'Destinations'}
            </div>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <div className="text-2xl font-bold text-gray-900">
              {Math.round(durationDays / (destinations.length || 1) * 10) / 10}
            </div>
            <div className="text-sm text-gray-600">Avg Days per City</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationTimeline;