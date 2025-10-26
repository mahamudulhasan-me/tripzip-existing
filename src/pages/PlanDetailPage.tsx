import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate, Link} from 'react-router-dom';
import { usePlans } from '../hooks/usePlans';
import { useWebSocket } from '../hooks/useWebSocket';
import { useNotifications } from '../components/common/NotificationManager';
import {
  formatDate,
  formatTravelerCount,
} from '../utils/formatters';
import { STATUS_COLORS } from '../utils/constants';
import SharePlanModal from '../components/dashboard/SharePlanModal';
import DeletePlanModal from '../components/dashboard/DeletePlanModal';
import ItineraryView from '../components/planning/ItineraryView';
import RealTimeProgressTracker from '../components/planning/RealTimeProgressTracker';

const PlanDetailPage: React.FC = () => {
  const { planId } = useParams<{ planId: string }>();
  const navigate = useNavigate();
  const { currentPlan, getPlan, removePlan, createShareLink, isLoading } = usePlans();
  const { showSuccess, showError } = useNotifications();
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [planLoading, setPlanLoading] = useState(true);
  const actionsMenuRef = useRef<HTMLDivElement>(null);

  // WebSocket connection for real-time updates - only connect if plan is processing
  const { isConnected, connectionStatus, disconnect } = useWebSocket(planId || '', {
    shouldConnect: currentPlan?.status === 'processing',
    onConnected: () => {
      console.log('WebSocket connected for plan detail page');
    },
    onDisconnected: () => {
      console.log('WebSocket disconnected for plan detail page');
    },
    onError: (error) => {
      console.error('WebSocket error in plan detail:', error);
    },
    onCompleted: (_data) => {
      showSuccess('Plan Complete!', 'Your travel plan has been generated successfully');
      // Refresh the plan data
      if (planId) {
        getPlan(planId);
      }
    }
  });

  useEffect(() => {
    if (planId) {
      const fetchPlan = async () => {
        setPlanLoading(true);
        const result = await getPlan(planId);
        if (!result.success) {
          setError(result.error || 'Failed to load plan');
        }
        setPlanLoading(false);
      };
      fetchPlan();
    } else {
      setPlanLoading(false);
    }
  }, [planId, getPlan]);

  // Disconnect WebSocket when plan completes
  useEffect(() => {
    // If plan status changes from processing to completed, disconnect
    if (currentPlan?.status === 'completed' || currentPlan?.status === 'failed') {
      disconnect();
    }
  }, [currentPlan?.status, disconnect]);

  // Track if component is mounted to avoid disconnecting on re-renders
  const isMountedRef = useRef(true);
  
  // Disconnect WebSocket when component unmounts (route change)
  useEffect(() => {
    isMountedRef.current = true;
    
    return () => {
      // Only disconnect if component is actually unmounting
      if (isMountedRef.current) {
        disconnect();
        isMountedRef.current = false;
      }
    };
  }, []); // Empty dependency array - only runs on mount/unmount

  // Handle clicks outside actions menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (actionsMenuRef.current && !actionsMenuRef.current.contains(event.target as Node)) {
        setShowActionsMenu(false);
      }
    };

    if (showActionsMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showActionsMenu]);

  const handleShare = async (permissions: string) => {
    if (!planId) return { success: false, error: 'Plan ID not found' };
    return await createShareLink(planId, permissions);
  };

  const handleDelete = async () => {
    if (!planId) return;
    const result = await removePlan(planId);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Failed to delete plan');
    }
  };

  if (isLoading || planLoading) {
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
          <h2 className="text-xl font-semibold text-secondary-900 mb-2">Error Loading Plan</h2>
          <p className="text-secondary-600 mb-4">{error}</p>
          <Link to="/dashboard" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  if (!currentPlan) {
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
          <h2 className="text-xl font-semibold text-secondary-900 mb-2">Plan Not Found</h2>
          <p className="text-secondary-600 mb-4">
            The travel plan you're looking for doesn't exist.
          </p>
          <Link to="/dashboard" className="btn-primary">
            Back to Dashboard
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
          <Link to="/dashboard" className="text-secondary-600 hover:text-secondary-800 mr-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </Link>
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col">
                <h1 className="text-3xl font-bold text-secondary-900">{currentPlan.title}</h1>
                <p className="text-secondary-600 mt-1">
                  {currentPlan.userInputs ? (
                    <>
                      {currentPlan.userInputs?.destinationCountry}
                      {formatTravelerCount(currentPlan.userInputs?.travelerCount)}
                    </>
                  ) : (
                    'Loading plan details...'
                  )}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium mt-2 sm:mt-0 self-start sm:self-auto ${
                  STATUS_COLORS[currentPlan.status as keyof typeof STATUS_COLORS]
                }`}
              >
                {currentPlan.status.charAt(0).toUpperCase() + currentPlan.status.slice(1)}
              </span>
            </div>
          </div>

          {/* Actions Menu */}
          <div className="relative" ref={actionsMenuRef}>
            <button
              onClick={() => setShowActionsMenu(!showActionsMenu)}
              className="btn-secondary flex items-center space-x-2 text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
              <span className="hidden sm:inline">Options</span>
            </button>

            {/* Dropdown Menu */}
            {showActionsMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                <div className="py-1">
                  {currentPlan.status === 'completed' && (
                    <>
                      {/* <button
                        onClick={() => {
                          setShowShareModal(true);
                          setShowActionsMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                          />
                        </svg>
                        <span>Share Plan</span>
                      </button> */}
                      
                      <button
                        onClick={() => {
                          window.print();
                          setShowActionsMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                        <span>Export as PDF</span>
                      </button>
                      
                      <div className="border-t border-gray-100 my-1"></div>
                    </>
                  )}
                  
                  <button
                    onClick={() => {
                      setShowDeleteModal(true);
                      setShowActionsMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    <span>Delete Plan</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Connection Status */}
        {currentPlan.status === 'processing' && (
          <div className="mb-6">
            <div className="flex items-center justify-between text-sm text-secondary-600 mb-2">
              <div className="flex items-center">
                <span>Processing your travel plan...</span>
                <div className={`ml-2 w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="ml-1 text-xs">
                  {isConnected ? 'Live updates' : 'Offline'}
                </span>
              </div>
              <span>{currentPlan.progress}%</span>
            </div>
            <div className="w-full bg-secondary-200 rounded-full h-3">
              <div
                className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${currentPlan.progress}%` }}
              />
            </div>
            {!isConnected && connectionStatus.reconnectAttempts > 0 && (
              <p className="text-xs text-yellow-600 mt-1">
                Reconnecting... (attempt {connectionStatus.reconnectAttempts})
              </p>
            )}
          </div>
        )}
      </div>

      {/* Plan Overview */}
      {currentPlan.status !== 'completed' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <div className="card">
              <h2 className="text-xl font-semibold text-secondary-900 mb-4">Trip Overview</h2>
              {currentPlan.userInputs ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-secondary-700 mb-1">Destinations</h3>
                      <p className="text-secondary-900">
                        {currentPlan.userInputs?.destinationCountry || ''}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-secondary-700 mb-1">Travelers</h3>
                      <p className="text-secondary-900">
                        {formatTravelerCount(currentPlan.userInputs?.travelerCount)}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-secondary-700 mb-1">Dates</h3>
                      <p className="text-secondary-900">
                        {formatDate(currentPlan.userInputs?.startDate)} -{' '}
                        {formatDate(currentPlan.userInputs?.endDate)}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-secondary-700 mb-1">Budget</h3>
                      <p className="text-secondary-900">
                        {currentPlan.userInputs?.budgetCategory?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Super Economy'} • {currentPlan.userInputs?.budgetCurrency || 'USD'}
                      </p>
                    </div>
                  </div>

                  {/* Advanced Preferences */}
                  {(currentPlan.userInputs?.travelStyle?.length ||
                    currentPlan.userInputs?.accommodationType?.length ||
                    currentPlan.userInputs?.activityPreferences?.length) && (
                    <div className="mt-6 pt-6 border-t border-secondary-200">
                      <h3 className="text-sm font-medium text-secondary-700 mb-3">Preferences</h3>
                      <div className="space-y-2">
                        {currentPlan.userInputs?.travelStyle?.length && (
                          <div>
                            <span className="text-sm text-secondary-600">Travel Style: </span>
                            <span className="text-sm text-secondary-900">
                              {currentPlan.userInputs?.travelStyle?.join(', ')}
                            </span>
                          </div>
                        )}
                        {currentPlan.userInputs?.accommodationType?.length && (
                          <div>
                            <span className="text-sm text-secondary-600">Accommodation: </span>
                            <span className="text-sm text-secondary-900">
                              {currentPlan.userInputs?.accommodationType?.join(', ')}
                            </span>
                          </div>
                        )}
                        {currentPlan.userInputs?.activityPreferences?.length && (
                          <div>
                            <span className="text-sm text-secondary-600">Activities: </span>
                            <span className="text-sm text-secondary-900">
                              {currentPlan.userInputs?.activityPreferences?.join(', ')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto mb-4"></div>
                  <p className="text-secondary-600">Loading plan details...</p>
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
                      STATUS_COLORS[currentPlan.status as keyof typeof STATUS_COLORS]
                    }`}
                  >
                    {currentPlan.status.charAt(0).toUpperCase() + currentPlan.status.slice(1)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-secondary-600">Credits Used</span>
                  <span className="text-sm text-secondary-900">{currentPlan.creditsUsed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-secondary-600">Created</span>
                  <span className="text-sm text-secondary-900">
                    {formatDate(currentPlan.createdAt)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-secondary-600">Last Updated</span>
                  <span className="text-sm text-secondary-900">
                    {formatDate(currentPlan.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>        
      )}
      

      {/* Itinerary */}
      {currentPlan.status === 'completed' && currentPlan.currentItinerary ? (
        <ItineraryView itinerary={currentPlan.currentItinerary} planId={currentPlan.id} />
      ) : currentPlan.status === 'processing' ? (
        <RealTimeProgressTracker
          planId={currentPlan.id}
          onComplete={() => {
            // Refresh the plan data when completed
            if (planId) {
              getPlan(planId);
            }
          }}
          onError={(error) => {
            setError(error);
            showError('Plan Generation Failed', error);
          }}
          showNotifications={false} // We handle notifications at the page level
        />
      ) : currentPlan.status === 'failed' ? (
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
          <p className="text-secondary-600 mb-4">
            We encountered an error while creating your travel plan. Please try creating a new plan.
          </p>
          <Link to="/create-plan" className="btn-primary">
            Create New Plan
          </Link>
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
          <p className="text-secondary-600">
            This plan is still in draft status. Complete the planning process to generate your
            itinerary.
          </p>
        </div>
      )}

      {/* Modals */}
      {showShareModal && (
        <SharePlanModal
          plan={currentPlan}
          onClose={() => setShowShareModal(false)}
          onShare={handleShare}
        />
      )}

      {showDeleteModal && (
        <DeletePlanModal
          plan={currentPlan}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </div>
  );
};

export default PlanDetailPage;
