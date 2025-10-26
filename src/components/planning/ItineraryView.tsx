import React, { useState } from 'react';
import { usePlans } from '../../hooks/usePlans';
import ItineraryHeader from './ItineraryHeader';
import TripHighlights from './TripHighlights';
import CostBreakdown from './CostBreakdown';
import DayByDayPreview from './DayByDayPreview';
import DayDetailTab from './DayDetailTab';
import FlightsTab from './FlightsTab';
import AccommodationsTab from './AccommodationsTab';
import ActivitiesTab from './ActivitiesTab';
import AttractionsTab from './AttractionsTab';
import {
  EnhancedItineraryViewProps,
  ItineraryTab,
  TabConfig,
  FlightData,
  AccommodationData,
  ActivityData,
  AttractionData,
  ComponentType,
} from '../../types/itinerary';

const ItineraryView: React.FC<EnhancedItineraryViewProps> = ({ itinerary, planId }) => {
  const [activeTab, setActiveTab] = useState<ItineraryTab>('day-detail');
  const { selectComponent } = usePlans();

  const handleComponentSelect = async (componentId: string, type: ComponentType) => {
    const result = await selectComponent(planId, componentId, type);
    if (!result.success) {
      console.error('Failed to select component:', result.error);
      // TODO: Show error toast/notification
    }
  };

  if (!itinerary) {
    return (
      <div className="card text-center py-12">
        <p className="text-secondary-600">No itinerary data available.</p>
      </div>
    );
  }

  const tabs: TabConfig[] = [
    // { id: 'overview', label: 'Overview', icon: '📋' },
    { id: 'day-detail', label: 'Day by Day', icon: '📅', count: itinerary.days?.length || 0 },
    { id: 'flights', label: 'Flights', icon: '✈️', count: itinerary.flights?.length || 0 },
    {
      id: 'accommodations',
      label: 'Hotels',
      icon: '🏨',
      count: itinerary.accommodations?.length || 0,
    },
    { id: 'activities', label: 'Activities', icon: '🎯', count: itinerary.activities?.length || 0 },
    {
      id: 'attractions',
      label: 'Attractions',
      icon: '📍',
      count: itinerary.attractions?.length || 0,
    },
  ];

  return (
    <div className="mobile-spacing">
      {/* Enhanced Itinerary Header */}
      <ItineraryHeader itinerary={itinerary} />

      {/* Main Itinerary Content */}
      <div className="mobile-card">
        <div className="border-b border-secondary-200 mb-4 sm:mb-6">
          {/* Mobile Tab Navigation - Horizontal Scroll */}
          <nav className="-mb-px flex overflow-x-auto scrollbar-hide space-x-2 sm:space-x-8 pb-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 py-2 px-3 sm:px-1 border-b-2 font-medium text-xs sm:text-sm transition-colors duration-200 touch-button ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-secondary-500 hover:text-secondary-700 hover:border-secondary-300'
                }`}
              >
                <span className="mr-1 sm:mr-2 text-sm sm:text-base">{tab.icon}</span>
                <span className="whitespace-nowrap">{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="ml-1 text-xs bg-secondary-200 text-secondary-600 px-1.5 py-0.5 rounded-full">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="min-h-[24rem]">
          {activeTab === 'overview' && (
            <div className="mobile-spacing">
              <h2 className="responsive-heading text-secondary-900 mb-4 sm:mb-6">Itinerary Overview</h2>

              {/* Trip Highlights Section */}
              <TripHighlights itinerary={itinerary} />

              {/* Cost Breakdown Section */}
              <CostBreakdown itinerary={itinerary} />

              {/* Day-by-Day Preview Section */}
              <DayByDayPreview itinerary={itinerary} />
            </div>
          )}

          {activeTab === 'day-detail' && (
            <DayDetailTab
              itinerary={itinerary}
              planId={planId}
              onActivitySelect={id => handleComponentSelect(id, 'activities')}
              onAttractionSelect={id => handleComponentSelect(id, 'attractions')}
            />
          )}

          {activeTab === 'flights' && (
            <FlightsTab
              flights={itinerary.days?.reduce(
                (acc, day) => acc.concat(day.flights || []),
                [] as FlightData[]
              )}
              onSelect={id => handleComponentSelect(id, 'flights')}
            />
          )}

          {activeTab === 'accommodations' && (
            <AccommodationsTab
              accommodations={itinerary.days?.reduce(
                (acc, day) => acc.concat(day.accommodations || []),
                [] as AccommodationData[]
              )}
              onSelect={id => handleComponentSelect(id, 'accommodations')}
            />
          )}

          {activeTab === 'activities' && (
            <ActivitiesTab
              activities={itinerary.days?.reduce(
                (acc, day) => acc.concat(day.activities || []),
                [] as ActivityData[]
              )}
              onSelect={id => handleComponentSelect(id, 'activities')}
            />
          )}

          {activeTab === 'attractions' && (
            <AttractionsTab
              attractions={itinerary.days?.reduce(
                (acc, day) => acc.concat(day.attractions || []),
                [] as AttractionData[]
              )}
              onSelect={id => handleComponentSelect(id, 'attractions')}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default ItineraryView;
