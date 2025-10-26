import React from 'react';
import { ActivityData } from '../../types/itinerary';
import ActivityCard from './ActivityCard';

interface ActivitiesTabProps {
  activities: ActivityData[];
  onSelect: (activityId: string) => void;
}

const ActivitiesTab: React.FC<ActivitiesTabProps> = ({ activities, onSelect }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mb-4">
          <svg className="w-16 h-16 text-secondary-300 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l2.414 2.414a1 1 0 00.707.293H15M9 10v4a2 2 0 002 2h2a2 2 0 002-2v-4M9 10V9a2 2 0 012-2h2a2 2 0 012 2v1" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-secondary-900 mb-2">No Activities Available</h3>
        <p className="text-secondary-600">
          There are no activities available for this itinerary yet.
        </p>
      </div>
    );
  }

  const selectedActivities = activities.filter(activity => activity.selected);
  const availableActivities = activities.filter(activity => !activity.selected);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="responsive-flex-col">
        <div>
          <h2 className="responsive-subheading text-secondary-900">Activities</h2>
          <p className="text-secondary-600 text-xs sm:text-sm mt-1">
            Choose from {activities.length} available activities for your trip
          </p>
        </div>
        
        {selectedActivities.length > 0 && (
          <div className="text-right sm:text-left">
            <div className="text-xs sm:text-sm text-secondary-600">
              {selectedActivities.length} selected
            </div>
            <div className="text-xs text-secondary-500">
              {availableActivities.length} available
            </div>
          </div>
        )}
      </div>

      {/* Selected Activities Section */}
      {selectedActivities.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <svg className="w-5 h-5 text-primary-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <h3 className="text-lg font-semibold text-secondary-900">Selected Activities</h3>
            <span className="ml-2 text-sm text-secondary-500">({selectedActivities.length})</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {selectedActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onSelect={onSelect}
                showBookingLink={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Available Activities Section */}
      {availableActivities.length > 0 && (
        <div>
          <div className="flex items-center mb-4">
            <svg className="w-5 h-5 text-secondary-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="text-lg font-semibold text-secondary-900">Available Activities</h3>
            <span className="ml-2 text-sm text-secondary-500">({availableActivities.length})</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
            {availableActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onSelect={onSelect}
                showBookingLink={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Summary Footer */}
      <div className="border-t border-secondary-200 pt-4 mt-8">
        <div className="flex items-center justify-between text-sm text-secondary-600">
          <span>
            Total activities: {activities.length}
          </span>
          <span>
            Selected: {selectedActivities.length} | Available: {availableActivities.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ActivitiesTab;