import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import PlanCreationForm from '../PlanCreationForm';
import authSlice from '../../../store/authSlice';
import plansSlice from '../../../store/plansSlice';

// Mock store
const mockStore = configureStore({
  reducer: {
    auth: authSlice,
    plans: plansSlice,
  },
  preloadedState: {
    auth: {
      user: {
        id: '1',
        email: 'test@example.com',
        displayName: 'Test User',
        credits: 50,
        avatarUrl: undefined,
        createdAt: '2023-01-01T00:00:00Z',
      },
      token: 'test-token',
      isAuthenticated: true,
      isLoading: false,
      error: null,
    },
    plans: {
      plans: [],
      currentPlan: null,
      isLoading: false,
      isCreating: false,
      error: null,
      progress: null,
    },
  },
});

const mockOnSubmit = jest.fn();

const renderWithProvider = (component: React.ReactElement) => {
  return render(<Provider store={mockStore}>{component}</Provider>);
};

describe('PlanCreationForm', () => {
  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('renders the form with basic information section', () => {
    renderWithProvider(
      <PlanCreationForm onSubmit={mockOnSubmit} isLoading={false} disabled={false} />
    );

    expect(screen.getByText('Basic Information')).toBeInTheDocument();
    expect(screen.getByText('Advanced Preferences')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /create travel plan/i })).toBeInTheDocument();
  });

  it('shows validation errors for empty required fields', async () => {
    renderWithProvider(
      <PlanCreationForm onSubmit={mockOnSubmit} isLoading={false} disabled={false} />
    );

    const submitButton = screen.getByRole('button', { name: /create travel plan/i });
    fireEvent.click(submitButton);

    expect(await screen.findByText(/plan title is required/i)).toBeInTheDocument();
    expect(await screen.findByText(/origin is required/i)).toBeInTheDocument();
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('allows adding destinations', () => {
    renderWithProvider(
      <PlanCreationForm onSubmit={mockOnSubmit} isLoading={false} disabled={false} />
    );

    const addButton = screen.getByRole('button', { name: /add another destination/i });
    fireEvent.click(addButton);

    // Check that we have more than one destination input
    const destinationInputs = screen.getAllByDisplayValue('');
    const destinationSection = screen.getByText(/add one or more destinations/i).closest('div');
    const inputsInDestinationSection = destinationSection?.querySelectorAll('input') || [];
    expect(inputsInDestinationSection.length).toBeGreaterThan(1);
  });

  it('shows advanced preferences when expanded', () => {
    renderWithProvider(
      <PlanCreationForm onSubmit={mockOnSubmit} isLoading={false} disabled={false} />
    );

    const advancedButton = screen.getByRole('button', { name: /advanced preferences/i });
    fireEvent.click(advancedButton);

    expect(screen.getByText(/traveler type/i)).toBeInTheDocument();
  });

  it('disables submit button when disabled prop is true', () => {
    renderWithProvider(
      <PlanCreationForm onSubmit={mockOnSubmit} isLoading={false} disabled={true} />
    );

    const submitButton = screen.getByRole('button', { name: /create travel plan/i });
    expect(submitButton).toBeDisabled();
  });
});
