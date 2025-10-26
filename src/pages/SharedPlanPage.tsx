import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePlans } from '../hooks/usePlans';
import { TravelPlan } from '../store/plansSlice';
import {
  formatDate,
  formatTravelerCount,
} from '../utils/formatters';
import { STATUS_COLORS } from '../utils/constants';
import ItineraryView from '../components/planning/ItineraryView';

const SharedPlanPage: React.FC = () => {
  const { shareToken } = useParams<{ shareToken: string }>();
  const { getSharedPlan } = usePlans();
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (shareToken) {
      const fetchSharedPlan = async () => {
        setIsLoading(true);
        const result = await getSharedPlan(shareToken);
        if (result.success && result.plan) {
          setPlan(result.plan);
        } else {
          setError(result.error || 'Failed to load shared plan');
        }
        setIsLoading(false);
      };
      fetchSharedPlan();
    }
  }, [shareToken, getSharedPlan]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-secondary-900 mb-2">
            Unable to Load Shared Plan
          </h2>
          <p className="text-secondary-600 mb-4">{error}</p>
          <Link to="/" className="btn-primary">
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-secondary-900 mb-2">Shared Plan Not Found</h2>
          <p className="text-secondary-600 mb-4">
            The shared travel plan you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/" className="btn-primary">
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="flex-1">
            <div className="flex items-center">
              <h1 className="text-3xl font-bold text-secondary-900 mr-4">{plan.title}</h1>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  STATUS_COLORS[plan.status as keyof typeof STATUS_COLORS]
                }`}
              >
                {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
              </span>
            </div>
            <p className="text-secondary-600 mt-1">
              {plan.userInputs?.destinationCountry} •{' '}
              {formatTravelerCount(plan.userInputs?.travelerCount)}
            </p>
          </div>

          {/* Shared Plan Notice */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-blue-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
              <div>
                <p className="text-sm font-medium text-blue-800">Shared Travel Plan</p>
                <p className="text-xs text-blue-600">This plan has been shared with you</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-primary-800">Like this travel plan?</h3>
              <p className="text-xs text-primary-600 mt-1">
                Create your own personalized travel plans with our AI-powered planning tool.
              </p>
            </div>
            <Link to="/register" className="btn-primary text-sm">
              Get Started
            </Link>
          </div>
        </div>
      </div>

      {/* Plan Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <div className="card">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Trip Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-medium text-secondary-700 mb-1">Destinations</h3>
                <p className="text-secondary-900">
                  {plan.userInputs?.destinationCountry}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-secondary-700 mb-1">Travelers</h3>
                <p className="text-secondary-900">
                  {formatTravelerCount(plan.userInputs?.travelerCount)}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-secondary-700 mb-1">Dates</h3>
                <p className="text-secondary-900">
                  {formatDate(plan.userInputs?.startDate)} - {formatDate(plan.userInputs?.endDate)}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-secondary-700 mb-1">Budget</h3>
                <p className="text-secondary-900">
                  {plan.userInputs?.budgetCategory?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Super Economy'} • {plan.userInputs?.budgetCurrency || 'USD'}
                </p>
              </div>
            </div>

            {/* Advanced Preferences */}
            {(plan.userInputs?.travelStyle?.length ||
              plan.userInputs?.accommodationType?.length ||
              plan.userInputs?.activityPreferences?.length) && (
              <div className="mt-6 pt-6 border-t border-secondary-200">
                <h3 className="text-sm font-medium text-secondary-700 mb-3">Preferences</h3>
                <div className="space-y-2">
                  {plan.userInputs?.travelStyle?.length && (
                    <div>
                      <span className="text-sm text-secondary-600">Travel Style: </span>
                      <span className="text-sm text-secondary-900">
                        {plan.userInputs?.travelStyle?.join(', ')}
                      </span>
                    </div>
                  )}
                  {plan.userInputs?.accommodationType?.length && (
                    <div>
                      <span className="text-sm text-secondary-600">Accommodation: </span>
                      <span className="text-sm text-secondary-900">
                        {plan.userInputs?.accommodationType?.join(', ')}
                      </span>
                    </div>
                  )}
                  {plan.userInputs?.activityPreferences?.length && (
                    <div>
                      <span className="text-sm text-secondary-600">Activities: </span>
                      <span className="text-sm text-secondary-900">
                        {plan.userInputs?.activityPreferences?.join(', ')}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="card">
            <h2 className="text-xl font-semibold text-secondary-900 mb-4">Plan Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-secondary-600">Status</span>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    STATUS_COLORS[plan.status as keyof typeof STATUS_COLORS]
                  }`}
                >
                  {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-secondary-600">Created</span>
                <span className="text-sm text-secondary-900">{formatDate(plan.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-secondary-600">Last Updated</span>
                <span className="text-sm text-secondary-900">{formatDate(plan.updatedAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Itinerary - Read-only for shared plans */}
      {plan.status === 'completed' && plan.currentItinerary ? (
        <div className="card">
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 text-yellow-600 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-sm text-yellow-800">
                This is a read-only view of a shared travel plan. Component selection is not
                available.
              </p>
            </div>
          </div>
          <ItineraryView itinerary={plan.currentItinerary} planId={plan.id} />
        </div>
      ) : plan.status === 'processing' ? (
        <div className="card text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-medium text-secondary-900 mb-2">Plan Still Processing</h3>
          <p className="text-secondary-600">
            This travel plan is still being generated. Check back later for the complete itinerary.
          </p>
        </div>
      ) : plan.status === 'failed' ? (
        <div className="card text-center py-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-secondary-900 mb-2">Plan Generation Failed</h3>
          <p className="text-secondary-600">
            This travel plan encountered an error during generation.
          </p>
        </div>
      ) : (
        <div className="card text-center py-12">
          <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-secondary-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-secondary-900 mb-2">Draft Plan</h3>
          <p className="text-secondary-600">This plan is still in draft status.</p>
        </div>
      )}
    </div>
  );
};

export default SharedPlanPage;
