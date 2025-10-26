import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import RealTimeProgressTracker from '../RealTimeProgressTracker';
import plansReducer from '../../../store/plansSlice';
import NotificationManager from '../../common/NotificationManager';

// Mock the WebSocket hook
jest.mock('../../../hooks/useWebSocket', () => ({
  useWebSocket: () => ({
    isConnected: true,
    connectionStatus: { isConnected: true, reconnectAttempts: 0 },
    reconnect: jest.fn(),
    requestStatus: jest.fn(),
    cancelPlan: jest.fn(),
  }),
}));

const mockStore = configureStore({
  reducer: {
    plans: plansReducer,
  },
  preloadedState: {
    plans: {
      plans: [],
      currentPlan: null,
      isLoading: false,
      isCreating: false,
      error: null,
      progress: {
        planId: 'test-plan-id',
        progress: 50,
        currentStep: 'Finding flights',
      },
    },
  },
});

describe('RealTimeProgressTracker', () => {
  const defaultProps = {
    planId: 'test-plan-id',
    onComplete: jest.fn(),
    onError: jest.fn(),
  };

  const renderComponent = (props = {}) => {
    return render(
      <Provider store={mockStore}>
        <NotificationManager>
          <RealTimeProgressTracker {...defaultProps} {...props} />
        </NotificationManager>
      </Provider>
    );
  };

  it('renders progress tracker with current step', () => {
    renderComponent();
    
    expect(screen.getByText('Creating Your Travel Plan')).toBeInTheDocument();
    expect(screen.getByText('Finding flights')).toBeInTheDocument();
    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('shows connection status', () => {
    renderComponent();
    
    expect(screen.getByText('Real-time updates active')).toBeInTheDocument();
  });

  it('displays progress steps', () => {
    renderComponent();
    
    expect(screen.getByText('Progress Steps')).toBeInTheDocument();
    expect(screen.getByText('Initializing')).toBeInTheDocument();
    expect(screen.getByText('Searching flights')).toBeInTheDocument();
  });

  it('shows cancel button when processing', () => {
    renderComponent();
    
    expect(screen.getByText('Cancel Plan')).toBeInTheDocument();
  });
});