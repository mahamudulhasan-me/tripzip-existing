import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

interface ProgressTrackerProps {
  planId: string;
  onComplete?: () => void;
  onError?: () => void;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ planId, onComplete, onError }) => {
  const { progress, plans } = useSelector((state: RootState) => state.plans);
  const [estimatedTimeRemaining, setEstimatedTimeRemaining] = useState<number | null>(null);
  const [startTime] = useState(Date.now());

  // Find the current plan
  const currentPlan = plans.find(p => p.id === planId);

  // Calculate estimated time remaining based on progress
  useEffect(() => {
    if (progress && progress.progress > 0 && progress.progress < 100) {
      const elapsed = Date.now() - startTime;
      const estimatedTotal = (elapsed / progress.progress) * 100;
      const remaining = Math.max(0, estimatedTotal - elapsed);
      setEstimatedTimeRemaining(Math.ceil(remaining / 1000)); // Convert to seconds
    }
  }, [progress, startTime]);

  // Handle completion and errors
  useEffect(() => {
    if (currentPlan?.status === 'completed') {
      onComplete?.();
    } else if (currentPlan?.status === 'failed' || progress?.error) {
      onError?.();
    }
  }, [currentPlan?.status, progress?.error, onComplete, onError]);

  const getProgressSteps = () => {
    const steps = [
      { name: 'Initializing', threshold: 5 },
      { name: 'Gathering destination info', threshold: 20 },
      { name: 'Finding flights', threshold: 40 },
      { name: 'Searching accommodations', threshold: 60 },
      { name: 'Discovering activities', threshold: 80 },
      { name: 'Creating itinerary', threshold: 95 },
      { name: 'Finalizing plan', threshold: 100 },
    ];

    const currentProgress = progress?.progress || currentPlan?.progress || 0;

    return steps.map((step, index) => ({
      ...step,
      completed: currentProgress >= step.threshold,
      active:
        currentProgress >= (steps[index - 1]?.threshold || 0) && currentProgress < step.threshold,
    }));
  };

  const steps = getProgressSteps();
  const currentProgress = progress?.progress || currentPlan?.progress || 0;
  const currentStep = progress?.currentStep || 'Initializing...';
  const hasError = currentPlan?.status === 'failed' || progress?.error;

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}m ${remainingSeconds}s`;
  };

  return (
    <div className="card max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          {hasError ? (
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
          ) : currentProgress === 100 ? (
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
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
              : 'Creating Your Travel Plan'}
        </h2>

        <p className="text-secondary-600">
          {hasError
            ? 'There was an error creating your travel plan. Please try again.'
            : currentProgress === 100
              ? 'Your personalized travel itinerary is ready!'
              : 'Our AI agents are working hard to create your perfect trip.'}
        </p>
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

      {/* Progress Steps */}
      {!hasError && (
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-secondary-900">Progress Steps</h3>

          <div className="space-y-3">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div
                  className={`
                  w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium
                  ${
                    step.completed
                      ? 'bg-green-100 text-green-800'
                      : step.active
                        ? 'bg-primary-100 text-primary-800'
                        : 'bg-secondary-100 text-secondary-500'
                  }
                `}
                >
                  {step.completed ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : step.active ? (
                    <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></div>
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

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
          <button onClick={() => window.history.back()} className="btn-secondary">
            Cancel
          </button>
        )}
      </div>

      {/* Fun Facts */}
      {!hasError && currentProgress < 100 && (
        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <h4 className="text-sm font-medium text-blue-800 mb-2">Did you know?</h4>
          <p className="text-sm text-blue-700">
            Our AI agents are searching through thousands of options to find the best flights,
            accommodations, and activities for your trip. This process typically takes 1-2 minutes
            to ensure you get the most personalized recommendations.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProgressTracker;
