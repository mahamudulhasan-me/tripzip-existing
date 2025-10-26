import React from 'react';
import { TripSummaryProps } from '../../types/itinerary';
// import { formatDate } from '../../utils/formatters';
import DestinationTimeline from './DestinationTimeline';

const TripSummary: React.FC<TripSummaryProps> = ({ itinerary }) => {
  const {
    title,
    description,
    // totalCost,
    // currency,
    // origin,
    destinations,
    startDate,
    endDate,
    durationDays,
    // travelerCount,
  } = itinerary;

  // const summaryItems = [
  //   {
  //     icon: (
  //       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
  //       </svg>
  //     ),
  //     label: 'Total Cost',
  //     value: formatCurrency(totalCost, currency),
  //     color: 'text-green-600',
  //   },
  //   {
  //     icon: (
  //       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8a1 1 0 011-1h3z" />
  //       </svg>
  //     ),
  //     label: 'Duration',
  //     value: `${durationDays} ${durationDays === 1 ? 'day' : 'days'}`,
  //     color: 'text-blue-600',
  //   },
  //   {
  //     icon: (
  //       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
  //       </svg>
  //     ),
  //     label: 'Travelers',
  //     value: `${travelerCount} ${travelerCount === 1 ? 'person' : 'people'}`,
  //     color: 'text-purple-600',
  //   },
  //   {
  //     icon: (
  //       <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
  //         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  //       </svg>
  //     ),
  //     label: 'Destinations',
  //     value: destinations.length > 0 ? `${destinations.length} ${destinations.length === 1 ? 'city' : 'cities'}` : '1 destination',
  //     color: 'text-red-600',
  //   },
  // ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      {/* Trip Title and Description */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
        {description && (
          <p className="text-gray-600 leading-relaxed">{description}</p>
        )}
      </div>

      {/* Trip Dates */}
      {/* <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8a1 1 0 011-1h3z" />
            </svg>
            <span className="text-sm font-medium text-gray-700">Travel Dates</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-900">
              {formatDate(startDate)} - {formatDate(endDate)}
            </div>
            <div className="text-xs text-gray-500">
              {origin} → {destinations.length > 0 ? destinations.join(', ') : 'Multiple destinations'}
            </div>
          </div>
        </div>
      </div> */}

      <div>
          <DestinationTimeline
            destinations={destinations || []}
            startDate={startDate}
            endDate={endDate}
            durationDays={durationDays}
          />
        </div>

      {/* Summary Stats Grid 
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryItems.map((item, index) => (
          <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-white mb-3 ${item.color}`}>
              {item.icon}
            </div>
            <div className="text-sm font-medium text-gray-700 mb-1">{item.label}</div>
            <div className={`text-lg font-bold ${item.color} break-words overflow-hidden`}>{item.value}</div>
          </div>
        ))}
      </div> */}

      {/* Quick Actions */}
      {/* <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
            </svg>
            Share Trip
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export PDF
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4h3a1 1 0 011 1v9a2 2 0 01-2 2H5a2 2 0 01-2-2V8a1 1 0 011-1h3z" />
            </svg>
            Add to Calendar
          </button>
        </div>
      </div> */}
    </div>
  );
};

export default TripSummary;