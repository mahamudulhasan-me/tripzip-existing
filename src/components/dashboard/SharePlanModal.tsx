import React, { useState } from 'react';
import { TravelPlan } from '../../store/plansSlice';

interface SharePlanModalProps {
  plan: TravelPlan;
  onClose: () => void;
  onShare: (
    permissions: string
  ) => Promise<{ success: boolean; shareUrl?: string; error?: string }>;
}

const SharePlanModal: React.FC<SharePlanModalProps> = ({ plan, onClose, onShare }) => {
  const [permissions, setPermissions] = useState('read');
  const [isLoading, setIsLoading] = useState(false);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await onShare(permissions);
      if (result.success && result.shareUrl) {
        setShareUrl(result.shareUrl);
      } else {
        setError(result.error || 'Failed to create share link');
      }
    } catch (err) {
      setError('Failed to create share link');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyUrl = async () => {
    if (shareUrl) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-secondary-900">Share Travel Plan</h3>
          <button onClick={onClose} className="text-secondary-400 hover:text-secondary-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="mb-4">
          <p className="text-sm text-secondary-600 mb-2">Share "{plan.title}" with others</p>
        </div>

        {!shareUrl ? (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-secondary-700 mb-2">
                Permissions
              </label>
              <select
                value={permissions}
                onChange={e => setPermissions(e.target.value)}
                className="block w-full px-3 py-2 border border-secondary-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="read">View Only</option>
                <option value="comment">View & Comment</option>
                <option value="edit">View & Edit</option>
              </select>
              <p className="text-xs text-secondary-500 mt-1">
                {permissions === 'read' && 'Recipients can only view the travel plan'}
                {permissions === 'comment' && 'Recipients can view and add comments'}
                {permissions === 'edit' && 'Recipients can view and make changes'}
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <div className="flex space-x-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-secondary-300 rounded-md text-secondary-700 hover:bg-secondary-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                Cancel
              </button>
              <button
                onClick={handleShare}
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Creating...' : 'Create Share Link'}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium text-secondary-700 mb-2">Share URL</label>
              <div className="flex">
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 px-3 py-2 border border-secondary-300 rounded-l-md bg-secondary-50 text-secondary-600 text-sm"
                />
                <button
                  onClick={handleCopyUrl}
                  className="px-4 py-2 bg-primary-600 text-white rounded-r-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {copied ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      />
                    </svg>
                  )}
                </button>
              </div>
              {copied && <p className="text-xs text-green-600 mt-1">Copied to clipboard!</p>}
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-md p-3 mb-4">
              <div className="flex">
                <svg
                  className="w-5 h-5 text-blue-400 mr-2 mt-0.5"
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
                <div>
                  <p className="text-sm text-blue-800 font-medium">Share link created!</p>
                  <p className="text-xs text-blue-600 mt-1">
                    Anyone with this link can{' '}
                    {permissions === 'read'
                      ? 'view'
                      : permissions === 'comment'
                        ? 'view and comment on'
                        : 'view and edit'}{' '}
                    your travel plan.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-full px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              Done
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default SharePlanModal;
