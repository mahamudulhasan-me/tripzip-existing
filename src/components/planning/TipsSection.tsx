import React from 'react';

interface TipsSectionProps {
  tips: string[];
  location: string;
}

const TipsSection: React.FC<TipsSectionProps> = ({ tips, location }) => {
  if (!tips || tips.length === 0) {
    return null;
  }

  const getTipIcon = (tip: string) => {
    const tipLower = tip.toLowerCase();    
    // Transportation tips
    if (tipLower.includes('transport') || tipLower.includes('taxi') || tipLower.includes('bus') || tipLower.includes('metro')) {
      return (
        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
          />
        </svg>
      );
    }
    
    // Food/dining tips
    if (tipLower.includes('food') || tipLower.includes('restaurant') || tipLower.includes('eat') || tipLower.includes('dining')) {
      return (
        <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"
          />
        </svg>
      );
    }
    
    // Money/budget tips
    if (tipLower.includes('money') || tipLower.includes('cost') || tipLower.includes('price') || tipLower.includes('budget')) {
      return (
        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
          />
        </svg>
      );
    }
    
    // Weather/clothing tips
    if (tipLower.includes('weather') || tipLower.includes('wear') || tipLower.includes('clothing') || tipLower.includes('dress')) {
      return (
        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
          />
        </svg>
      );
    }
    
    // Safety/security tips
    if (tipLower.includes('safe') || tipLower.includes('security') || tipLower.includes('careful') || tipLower.includes('avoid')) {
      return (
        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      );
    }
    
    // Time/schedule tips
    if (tipLower.includes('time') || tipLower.includes('early') || tipLower.includes('late') || tipLower.includes('schedule')) {
      return (
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      );
    }
    
    // Default tip icon
    return (
      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    );
  };

  return (
    <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
          />
        </svg>
        <h3 className="text-xl font-semibold text-secondary-900">
          Travel Tips for {location}
        </h3>
      </div>

      <div className="space-y-3">
        {tips.map((tip, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 p-3 bg-white bg-opacity-60 rounded-lg border border-yellow-100"
          >
            <div className="flex-shrink-0 mt-0.5">
              {getTipIcon(tip)}
            </div>
            <div className="flex-1">
              <p className="text-secondary-700 leading-relaxed">{tip}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Additional helpful info */}
      <div className="mt-4 p-3 bg-white bg-opacity-40 rounded-lg border border-yellow-100">
        <div className="flex items-center space-x-2 text-sm text-secondary-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>
            These tips are curated specifically for your visit to {location}. 
            Always check local conditions and regulations before your trip.
          </span>
        </div>
      </div>
    </div>
  );
};

export default TipsSection;