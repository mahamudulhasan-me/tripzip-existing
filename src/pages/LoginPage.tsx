import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginForm, OAuthButtons } from '../components/auth';
import TripZipLogo from '../components/ui/TripZipLogo';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-secondary-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="sm:mx-auto flex items-center justify-center">
          <TripZipLogo />
        </div>
        <div className="text-center">
          <p className="text-secondary-600">Your AI-powered travel planning companion</p>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
          {/* OAuth Buttons */}
          <div className="mb-6">
            <OAuthButtons onSuccess={handleLoginSuccess} />
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-secondary-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-secondary-500">Or continue with email</span>
            </div>
          </div>

          {/* Login Form */}
          <LoginForm onSuccess={handleLoginSuccess} />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
