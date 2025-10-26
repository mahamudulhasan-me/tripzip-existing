import React, { useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';

interface OAuthButtonsProps {
  onSuccess?: () => void;
  disabled?: boolean;
}

declare global {
  interface Window {
    google: any;
  }
}

const OAuthButtons: React.FC<OAuthButtonsProps> = ({ onSuccess, disabled = false }) => {
  const { googleLogin, isLoading } = useAuth();

  useEffect(() => {
    // Initialize Google Identity Services when component mounts
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
        callback: handleGoogleResponse,
        auto_select: false,
        cancel_on_tap_outside: true,
      });
    }
  }, []);

  const handleGoogleResponse = async (response: any) => {
    try {
      console.log('Google OAuth response:', response);
      
      // The response contains the authorization code or credential
      const result = await googleLogin(response.credential || response.code);
      
      if (result.success && onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Google login error:', error);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      if (window.google) {
        // Use Google Identity Services to prompt for sign-in
        window.google.accounts.id.prompt();
      } else {
        console.error('Google Identity Services not loaded');
        alert('Google sign-in is temporarily unavailable. Please try again later.');
      }
    } catch (error) {
      console.error('Google login error:', error);
    }
  };

  // const handleAppleLogin = async () => {
  //   try {
  //     // In a real implementation, you would use Apple's Sign In SDK
  //     // For now, we'll simulate the OAuth flow
  //     console.log('Apple OAuth flow would be initiated here');

  //     // This is where you would get the token from Apple's OAuth response
  //     // const token = await getAppleOAuthToken();
  //     // const result = await appleLogin(token);
  //     // if (result.success && onSuccess) {
  //     //   onSuccess();
  //     // }

  //     // For demo purposes, we'll show an alert
  //     alert("Apple OAuth integration would be implemented here using Apple's Sign In SDK");
  //   } catch (error) {
  //     console.error('Apple login error:', error);
  //   }
  // };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleGoogleLogin}
        disabled={disabled || isLoading}
        className="w-full flex justify-center items-center px-4 py-2 border border-secondary-300 rounded-md shadow-sm bg-white text-sm font-medium text-secondary-700 hover:bg-secondary-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        Continue with Google
      </button>

      {/* <button
        type="button"
        onClick={handleAppleLogin}
        disabled={disabled || isLoading}
        className="w-full flex justify-center items-center px-4 py-2 border border-secondary-300 rounded-md shadow-sm bg-black text-sm font-medium text-white hover:bg-secondary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        Continue with Apple
      </button> */}
    </div>
  );
};

export default OAuthButtons;
