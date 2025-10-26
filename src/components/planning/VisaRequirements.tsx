import React from 'react';
import { VisaRequirements as VisaRequirementsType } from '../../types/itinerary';

interface VisaRequirementsProps {
  visaRequirements: VisaRequirementsType;
}

const VisaRequirements: React.FC<VisaRequirementsProps> = ({ visaRequirements }) => {
  return (
    <div className="mobile-card">
      <div className="flex items-center mb-4">
        <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="responsive-subheading text-gray-900">Visa Requirements</h3>
      </div>
      
      <div className="space-y-6">
        {Object.entries(visaRequirements).map(([country, visa]) => (
          <div key={country} className="border border-gray-200 rounded-lg p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg sm:text-xl font-bold text-gray-900">{country}</h4>
              <div className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                visa.visaRequired 
                  ? 'bg-red-100 text-red-800 border border-red-200' 
                  : 'bg-green-100 text-green-800 border border-green-200'
              }`}>
                {visa.visaRequired ? 'Visa Required' : 'No Visa Required'}
              </div>
            </div>
            
            <div className="space-y-4">
              {/* Summary */}
              <div>
                <p className="text-sm sm:text-base text-gray-700">{visa.summary}</p>
              </div>
              
              {/* Application Process */}
              <div>
                <h5 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Application Process</h5>
                <p className="text-sm text-gray-600">{visa.applicationProcessOverview}</p>
              </div>
              
              {/* Required Documents */}
              {visa.requiredDocumentsOverview && visa.requiredDocumentsOverview.length > 0 && (
              <div>
                <h5 className="text-sm sm:text-base font-semibold text-gray-900 mb-2">Required Documents</h5>
                <ul className="space-y-1">
                  {visa.requiredDocumentsOverview.map((doc, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              )}
              
              {/* Processing Time and Official Link */}
              <div className="responsive-grid-1-2 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-xs sm:text-sm font-medium text-blue-900 mb-1">Processing Time</div>
                  <div className="text-sm sm:text-base text-blue-800">{visa.estimatedProcessingTime}</div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="text-xs sm:text-sm font-medium text-green-900 mb-1">Official Website</div>
                  <a 
                    href={visa.officialLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-green-600 hover:text-green-800 underline break-all"
                  >
                    Apply Online
                  </a>
                </div>
              </div>
              
              {/* Important Notes */}
              {visa.importantNotes && visa.importantNotes.length > 0 && (
                <div>
                  <h5 className="text-sm sm:text-base font-semibold text-gray-900 mb-2 flex items-center">
                    <svg className="w-4 h-4 text-amber-500 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    Important Notes
                  </h5>
                  <div className="space-y-2">
                    {visa.importantNotes.map((note, index) => (
                      <div key={index} className="flex items-start space-x-2 p-2 bg-amber-50 rounded border border-amber-200">
                        <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-700">{note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VisaRequirements;
