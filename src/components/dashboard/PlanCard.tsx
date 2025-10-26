import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TravelPlan } from '../../store/plansSlice';
import {
  formatDate,
  formatTravelerCount,
  formatTimeAgo,
} from '../../utils/formatters';
import { STATUS_COLORS } from '../../utils/constants';
import SharePlanModal from './SharePlanModal';
import DeletePlanModal from './DeletePlanModal';

interface PlanCardProps {
  plan: TravelPlan;
  onDelete: (planId: string) => void;
  onShare: (
    planId: string,
    permissions: string
  ) => Promise<{ success: boolean; shareUrl?: string; error?: string }>;
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, onDelete, onShare }) => {
  const [showShareModal, setShowShareModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const handleShare = async (permissions: string) => {
    const result = await onShare(plan.id, permissions);
    if (result.success) {
      setShowShareModal(false);
    }
    return result;
  };

  const handleDelete = () => {
    onDelete(plan.id);
    setShowDeleteModal(false);
  };

  return (
    <>
      <div className="border border-secondary-200 rounded-lg p-6 hover:border-primary-300 transition-colors bg-white">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            {/* Plan Title */}
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-semibold text-secondary-900 truncate">{plan.title}</h3>
              <span
                className={`ml-3 px-2 py-1 rounded-full text-xs font-medium ${
                  STATUS_COLORS[plan.status as keyof typeof STATUS_COLORS]
                }`}
              >
                {plan.status.charAt(0).toUpperCase() + plan.status.slice(1)}
              </span>
            </div>

            {/* Plan Details */}
            <div className="space-y-1 mb-3">
              <p className="text-sm text-secondary-600">
                <span className="font-medium">Destinations:</span>{' '}
                {plan.userInputs?.destinationCountry}
              </p>
              <p className="text-sm text-secondary-600">
                <span className="font-medium">Travelers:</span>{' '}
                {formatTravelerCount(plan.userInputs?.travelerCount)}
              </p>
              <p className="text-sm text-secondary-600">
                <span className="font-medium">Dates:</span> {formatDate(plan.userInputs?.startDate)}{' '}
                - {formatDate(plan.userInputs?.endDate)}
              </p>
              {plan.creditsUsed > 0 && (
                <p className="text-sm text-secondary-600">
                  <span className="font-medium">Credits used:</span> {plan.creditsUsed}
                </p>
              )}
            </div>

            {/* Progress Bar for Processing Plans */}
            {plan.status === 'processing' && (
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm text-secondary-600 mb-1">
                  <span>Processing...</span>
                  <span>{plan.progress}%</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${plan.progress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Timestamps */}
            <div className="flex items-center space-x-4 text-xs text-secondary-500">
              <span>Created {formatTimeAgo(plan.createdAt)}</span>
              {plan.updatedAt !== plan.createdAt && (
                <span>Updated {formatTimeAgo(plan.updatedAt)}</span>
              )}
            </div>
          </div>

          {/* Actions Menu */}
          <div className="relative ml-4">
            <button
              onClick={() => setShowActions(!showActions)}
              className="p-2 text-secondary-400 hover:text-secondary-600 rounded-full hover:bg-secondary-100"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                />
              </svg>
            </button>

            {showActions && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 z-10">
                <div className="py-1">
                  <Link
                    to={`/plans/${plan.id}`}
                    className="block px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-100"
                    onClick={() => setShowActions(false)}
                  >
                    View Details
                  </Link>
                  {/* {plan.status === 'completed' && (
                    <button
                      onClick={() => {
                        setShowShareModal(true);
                        setShowActions(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-secondary-700 hover:bg-secondary-100"
                    >
                      Share Plan
                    </button>
                  )} */}
                  <button
                    onClick={() => {
                      setShowDeleteModal(true);
                      setShowActions(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-50"
                  >
                    Delete Plan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-secondary-200">
          <Link
            to={`/plans/${plan.id}`}
            className="text-primary-600 hover:text-primary-700 font-medium text-sm"
          >
            View Plan →
          </Link>

          {/* {plan.status === 'completed' && (
            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center space-x-1 text-secondary-600 hover:text-secondary-700 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                />
              </svg>
              <span>Share</span>
            </button>
          )} */}
        </div>
      </div>

      {/* Modals */}
      {showShareModal && (
        <SharePlanModal
          plan={plan}
          onClose={() => setShowShareModal(false)}
          onShare={handleShare}
        />
      )}

      {showDeleteModal && (
        <DeletePlanModal
          plan={plan}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
        />
      )}
    </>
  );
};

export default PlanCard;
