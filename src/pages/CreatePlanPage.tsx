import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlans } from '../hooks/usePlans';
import { useNotifications } from '../components/common/NotificationManager';
import { UserInputs } from '../store/plansSlice';
import PlanCreationForm from '../components/planning/PlanCreationForm';
import RealTimeProgressTracker from '../components/planning/RealTimeProgressTracker';

const CreatePlanPage: React.FC = () => {
  const navigate = useNavigate();
  const { createPlan, isCreating } = usePlans();
  const { showError, showSuccess } = useNotifications();
  const [createdPlanId, setCreatedPlanId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (title: string, userInputs: UserInputs) => {
    try {
      setIsProcessing(true);
      const result = await createPlan(title, userInputs);
      
      if (result.success && result.plan) {
        setCreatedPlanId(result.plan.id);
        // showSuccess('Plan Created', 'Your travel plan is now being generated');
      } else {
        console.error("creation failed: ", result.error)
        const errorMsg = result.error || 'Failed to create travel plan';
        showError('Creation Failed', errorMsg);
        setIsProcessing(false);
      }
    } catch (error) {
      console.error("creation failed: ", error)
      const errorMsg = 'An unexpected error occurred';
      showError('Creation Failed', errorMsg);
      setIsProcessing(false);
    }
  };

  const handlePlanComplete = () => {
    if (createdPlanId) {
      showSuccess('Plan Ready!', 'Your travel plan has been completed');
      navigate(`/plans/${createdPlanId}`);
    }
  };

  const handlePlanError = () => {
    // showError('Generation Failed', error);
    setIsProcessing(false);
    setCreatedPlanId(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-secondary-900 mb-4">
          {isProcessing ? 'Creating Your Travel Plan' : 'Create New Travel Plan'}
        </h1>
        <p className="text-lg text-secondary-600">
          {isProcessing 
            ? 'Our AI agents are working on your personalized itinerary'
            : 'Tell us about your dream trip and we\'ll create a personalized itinerary for you'
          }
        </p>
      </div>

      {/* Show progress tracker if plan is being processed */}
      {isProcessing && createdPlanId ? (
        <RealTimeProgressTracker
          planId={createdPlanId}
          onComplete={handlePlanComplete}
          onError={handlePlanError}
          showNotifications={false}
        />
      ) : (
        <div>
          {/* Show creation form */}
          <PlanCreationForm
            onSubmit={handleSubmit}
            isLoading={isCreating}
            disabled={isProcessing}
          />
        </div>
      )}

      {/* Back to Dashboard Link */}
      {!isProcessing && (
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-secondary-600 hover:text-secondary-800 text-sm"
          >
            ← Back to Dashboard
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatePlanPage;