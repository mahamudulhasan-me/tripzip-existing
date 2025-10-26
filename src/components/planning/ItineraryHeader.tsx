import React from 'react';
import { EnhancedItineraryData } from '../../types/itinerary';
import PhotoGallery from './PhotoGallery';
import TripSummary from './TripSummary';
import BudgetSummary from './BudgetSummary';
import VisaRequirements from './VisaRequirements';

interface ItineraryHeaderProps {
  itinerary: EnhancedItineraryData;
}

const ItineraryHeader: React.FC<ItineraryHeaderProps> = ({ itinerary }) => {
  const {
    photos,
  } = itinerary;

  return (
    <div className="mobile-spacing mb-6 sm:mb-8">
      {/* Photo Gallery Section */}
      <div className="mobile-card">
        <PhotoGallery
          photos={photos || []}
          title=""
          className="w-full"
        />
      </div>

      {/* Main Content Grid */}
      <div className="responsive-grid-1-2">
        {/* Trip Summary */}
        <div>
          <TripSummary itinerary={itinerary} />
        </div>
        {/* Budget Summary Section (if available) */}
        {itinerary.budgetSummary && (
          <BudgetSummary budgetSummary={itinerary.budgetSummary} />
        )}        
      </div>

      {/* Trip Highlights Section (if available) */}
      {itinerary.highlights && itinerary.highlights.length > 0 && (
        <div className="mobile-card">
          <div className="flex items-center mb-4">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            <h3 className="responsive-subheading text-gray-900">Trip Highlights</h3>
          </div>
          
          <div className="responsive-grid-1-2-3">
            {itinerary.highlights.map((highlight, index) => (
              <div key={index} className="p-3 sm:p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
                <div className="flex items-start space-x-2 sm:space-x-3">
                  {highlight.icon && (
                    <div className="text-xl sm:text-2xl flex-shrink-0">{highlight.icon}</div>
                  )}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">{highlight.title}</h4>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2 line-clamp-2">{highlight.description}</p>
                    {highlight.value && (
                      <div className="text-base sm:text-lg font-bold text-yellow-600">{highlight.value}</div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Visa Requirements Section (if available) */}
      {itinerary.visaRequirements && Object.keys(itinerary.visaRequirements).length > 0 && (
        <VisaRequirements visaRequirements={itinerary.visaRequirements} />
      )}

      {/* Cost Breakdown Section (if available) */}
      {itinerary.costBreakdown && (
        <div className="mobile-card">
          <div className="flex items-center mb-4">
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
            <h3 className="responsive-subheading text-gray-900">Cost Breakdown</h3>
          </div>
          
          <div className="responsive-grid-2-4 sm:grid-cols-3 lg:grid-cols-6">
            {Object.entries(itinerary.costBreakdown).map(([category, amount]) => {
              if (category === 'currency' || category === 'total') return null;
              
              const categoryIcons: { [key: string]: React.ReactElement } = {
                flights: (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                ),
                accommodations: (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
                activities: (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15M9 10v4a2 2 0 002 2h2a2 2 0 002-2v-4M9 10V9a2 2 0 012-2h2a2 2 0 012 2v1" />
                  </svg>
                ),
                attractions: (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                transportation: (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2v0a2 2 0 01-2 2H8a2 2 0 01-2-2v0a2 2 0 01-2-2V9a2 2 0 012-2h0V7z" />
                  </svg>
                ),
                other: (
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                  </svg>
                ),
              };
              
              return (
                <div key={category} className="text-center p-2 sm:p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full mx-auto mb-2 text-gray-600">
                    {categoryIcons[category] || categoryIcons.other}
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-gray-700 capitalize mb-1">
                    {category.replace('_', ' ')}
                  </div>
                  <div className="text-sm sm:text-lg font-bold text-gray-900">
                    ${typeof amount === 'number' ? amount.toLocaleString() : '0'}
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Total cost display */}
          <div className="mt-4 sm:mt-6 pt-4 border-t border-gray-200">
            <div className="responsive-flex-col">
              <span className="text-base sm:text-lg font-semibold text-gray-900">Total Trip Cost</span>
              <span className="text-xl sm:text-2xl font-bold text-green-600">
                ${itinerary.cost_breakdown.total.toLocaleString()} {itinerary.cost_breakdown.currency}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ItineraryHeader;