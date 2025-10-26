import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';
import { useWebSocket } from '../../hooks/useWebSocket';
import { useNotifications } from '../common/NotificationManager';
import { usePlans } from '../../hooks/usePlans';

interface RealTimeProgressTrackerProps {
  planId: string;
  onComplete?: () => void;
  onError?: (error: string) => void;
  showNotifications?: boolean;
}

interface CrewStatus {
  type: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress?: number;
  data?: any;
}

const RealTimeProgressTracker: React.FC<RealTimeProgressTrackerProps> = ({ 
  planId, 
  onComplete, 
  onError,
  showNotifications = true 
}) => {
  const { progress, plans } = useSelector((state: RootState) => state.plans);
  const { showSuccess, showError, showInfo } = useNotifications();
  const { cancelPlan: cancelPlanAPI } = usePlans();
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState<number | null>(null);
  const [startTime] = useState(Date.now());
  const [crewStatuses, setCrewStatuses] = useState<Record<string, CrewStatus>>({});
  const [connectionRetries, setConnectionRetries] = useState(0);

  // Find the current plan
  const currentPlan = plans.find(p => p.id === planId);

  // WebSocket connection with event handlers
  const { 
    isConnected, 
    connectionStatus, 
    reconnect, 
    requestStatus, 
    cancelPlan
  } = useWebSocket(planId, {
    onConnected: () => {
      if (showNotifications && connectionRetries > 0) {
        showInfo('Connection Restored', 'Real-time updates are now active');
      }
      setConnectionRetries(0);
      // Request initial status
      setTimeout(() => requestStatus(), 1000);
    },
    onDisconnected: () => {
      setConnectionRetries(prev => prev + 1);
      if (showNotifications && connectionRetries === 0) {
        showInfo('Connection Lost', 'Attempting to reconnect...');
      }
    },
    onError: (error) => {
      // if (showNotifications) {
      //   showError('Connection Error', error);
      // }
      onError?.(error);
    },
    onProgress: (progressData) => {
      if (showNotifications && progressData.currentStep) {
        showInfo('Progress Update', progressData.currentStep);
      }
    },
    onCompleted: (_data) => {
      if (showNotifications) {
        showSuccess('Plan Complete!', 'Your travel plan has been generated successfully');
      }
      onComplete?.();
    },
    onCrewUpdate: (update) => {
      setCrewStatuses(prev => ({
        ...prev,
        [update.crewType]: {
          type: update.crewType,
          status: update.status,
          data: update.data
        }
      }));

      if (showNotifications && update.status === 'completed') {
        showInfo('Crew Complete', `${update.crewType} crew has finished processing`);
      }
    }
  });

  // Calculate estimated time remaining based on progress
  useEffect(() => {
    if (progress && progress.progress > 0 && progress.progress < 100) {
      const elapsed = Date.now() - startTime;
      const estimatedTotal = (elapsed / progress.progress) * 100;
      const remaining = Math.max(0, estimatedTotal - elapsed);
      setEstimatedTimeRemaining(Math.ceil(remaining / 1000)); // Convert to seconds
    } else {
      setEstimatedTimeRemaining(null);
    }
  }, [progress, startTime]);

  // Handle completion and errors
  useEffect(() => {
    if (currentPlan?.status === 'completed') {
      onComplete?.();
    } else if (currentPlan?.status === 'failed' || progress?.error) {
      onError?.(progress?.error || 'Plan generation failed');
    }
  }, [currentPlan?.status, progress?.error, onComplete, onError]);

  const getProgressSteps = () => {
    const steps = [
      { name: 'Initializing', threshold: 5, crew: 'initialization' },
      { name: 'Gathering destination info', threshold: 20, crew: 'city_planning' },
      { name: 'Checking visa requirements', threshold: 30, crew: 'visa_requirements' },
      { name: 'Finding weather data', threshold: 40, crew: 'weather_data' },
      { name: 'Searching flights', threshold: 55, crew: 'flight_data' },
      { name: 'Finding accommodations', threshold: 70, crew: 'accommodation_data' },
      { name: 'Discovering activities', threshold: 85, crew: 'activity_data' },
      { name: 'Finding attractions', threshold: 90, crew: 'poi_data' },
      { name: 'Creating itinerary', threshold: 95, crew: 'itinerary_generation' },
      { name: 'Finalizing plan', threshold: 100, crew: 'finalization' },
    ];

    const currentProgress = progress?.progress || currentPlan?.progress || 0;

    return steps.map((step, index) => {
      const crewStatus = crewStatuses[step.crew];
      return {
        ...step,
        completed: currentProgress >= step.threshold,
        active: currentProgress >= (steps[index - 1]?.threshold || 0) && currentProgress < step.threshold,
        crewStatus: crewStatus?.status || 'pending'
      };
    });
  };

  const steps = getProgressSteps();
  const currentProgress = progress?.progress || currentPlan?.progress || 0;
  const currentStep = steps.find(step => currentProgress < step.threshold)?.name || 'Finalizing plan';
  const hasError = currentPlan?.status === 'failed' || progress?.error;

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  const handleCancelPlan = async () => {
    if (window.confirm('Are you sure you want to cancel this plan? This action cannot be undone.')) {
      const result = await cancelPlanAPI(planId);
      if (result.success) {
        if (showNotifications) {
          showInfo('Plan Cancelled', 'Your travel plan has been cancelled successfully');
        }
        // Also call the WebSocket cancel method for immediate feedback
        cancelPlan();
      } else {
        if (showNotifications) {
          showError('Cancellation Failed', result.error || 'Failed to cancel plan');
        }
        // if (onError) {
        //   onError(result.error || 'Failed to cancel plan');
        // }
      }
    }
  };

  return (
    <div className="card max-w-2xl mx-auto">
      {/* Connection Status */}
      {!isConnected && (
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-yellow-600 mr-2"></div>
              <span className="text-sm text-yellow-800">
                {connectionStatus.reconnectAttempts > 0 
                  ? `Reconnecting... (attempt ${connectionStatus.reconnectAttempts})`
                  : 'Connecting to real-time updates...'
                }
              </span>
            </div>
            <button
              onClick={reconnect}
              className="text-sm text-yellow-600 hover:text-yellow-800 underline"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          {hasError ? (
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : currentProgress === 100 ? (
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          ) : (
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          )}
        </div>

        <h2 className="text-2xl font-bold text-secondary-900 mb-2">
          {hasError
            ? 'Plan Creation Failed'
            : currentProgress === 100
              ? 'Plan Created Successfully!'
              : 'Creating Your Travel Plan'
          }
        </h2>

        <p className="text-secondary-600">
          {hasError
            ? 'There was an error creating your travel plan.'
            : currentProgress === 100
              ? 'Your personalized travel itinerary is ready!'
              : 'Our AI agents are working hard to create your perfect trip.'
          }
        </p>

        {/* Real-time connection indicator */}
        <div className="flex items-center justify-center mt-2">
          <div className={`w-2 h-2 rounded-full mr-2 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-xs text-secondary-500">
            {isConnected ? 'Real-time updates active' : 'Real-time updates disconnected'}
          </span>
        </div>
      </div>

      {/* Error Message */}
      {hasError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-800">
            {progress?.error || 'An unexpected error occurred while creating your travel plan.'}
          </p>
        </div>
      )}

      {/* Progress Bar */}
      {!hasError && (
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-secondary-600 mb-2">
            <span>{currentStep}</span>
            <span>{currentProgress}%</span>
          </div>

          <div className="w-full bg-secondary-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${currentProgress}%` }}
            >
              <div className="h-full bg-white bg-opacity-30 rounded-full animate-pulse"></div>
            </div>
          </div>

          {estimatedTimeRemaining && currentProgress < 100 && (
            <p className="text-xs text-secondary-500 mt-2 text-center">
              Estimated time remaining: {formatTime(estimatedTimeRemaining)}
            </p>
          )}
        </div>
      )}

      {/* Progress Steps with Crew Status */}
      {!hasError && (
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-secondary-900">Progress Steps</h3>

          <div className="space-y-3">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div
                  className={`
                    w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                    ${step.completed
                      ? 'bg-green-100 text-green-800'
                      : step.active
                        ? 'bg-primary-100 text-primary-800'
                        : 'bg-secondary-100 text-secondary-500'
                    }
                  `}
                >
                  {step.completed ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : step.active ? (
                    <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></div>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                <div className="flex-1">
                  <span
                    className={`text-sm ${
                      step.completed
                        ? 'text-green-800 font-medium'
                        : step.active
                          ? 'text-primary-800 font-medium'
                          : 'text-secondary-500'
                    }`}
                  >
                    {step.name}
                  </span>
                  
                  {/* Crew status indicator */}
                  {step.crewStatus !== 'pending' && (
                    <div className="text-xs text-secondary-400 mt-1">
                      Crew: {step.crewStatus}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-8 flex justify-center space-x-4">
        {hasError ? (
          <>
            <button onClick={() => window.history.back()} className="btn-secondary">
              Go Back
            </button>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Try Again
            </button>
          </>
        ) : currentProgress === 100 ? (
          <button onClick={onComplete} className="btn-primary">
            View Your Plan
          </button>
        ) : (
          <>
            <button onClick={handleCancelPlan} className="btn-secondary">
              Cancel Plan
            </button>
            {!isConnected && (
              <button onClick={reconnect} className="btn-primary">
                Reconnect
              </button>
            )}
          </>
        )}
      </div>

      {/* Real-time Status Info */}
      {!hasError && currentProgress < 100 && (
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Real-time Updates</h4>
          <p className="text-sm text-blue-700">
            You're receiving live updates as our AI agents work on your travel plan. 
            {isConnected 
              ? ' The connection is active and you\'ll be notified of each step.'
              : ' Connection is currently offline, but we\'ll keep trying to reconnect.'
            }
          </p>
          
          {Object.keys(crewStatuses).length > 0 && (
            <div className="mt-3">
              <p className="text-xs text-blue-600 font-medium mb-1">Active Crews:</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(crewStatuses).map(([crew, status]) => (
                  <span
                    key={crew}
                    className={`px-2 py-1 rounded-full text-xs ${
                      status.status === 'completed'
                        ? 'bg-green-100 text-green-800'
                        : status.status === 'running'
                          ? 'bg-blue-100 text-blue-800'
                          : status.status === 'failed'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {crew}: {status.status}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RealTimeProgressTracker;