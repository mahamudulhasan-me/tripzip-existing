import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ActivitiesTab from '../ActivitiesTab';
import { ActivityData } from '../../../types/itinerary';

// Mock the ActivityCard component
jest.mock('../ActivityCard', () => {
  return function MockActivityCard({ activity, onSelect }: { activity: ActivityData; onSelect: (id: string) => void }) {
    return (
      <div data-testid={`activity-card-${activity.id}`}>
        <span>{activity.name}</span>
        <button onClick={() => onSelect(activity.id)}>Select</button>
      </div>
    );
  };
});

const mockActivities: ActivityData[] = [
  {
    id: 'activity-1',
    name: 'Selected Activity',
    date: '2024-03-15',
    latitude: 40.7128,
    longitude: -74.0060,
    pictures: [],
    bookingLink: '',
    minimumDuration: '2 hours',
    price: 50,
    currency: 'USD',
    summary: 'Test activity',
    selected: true,
  },
  {
    id: 'activity-2',
    name: 'Available Activity',
    date: '2024-03-15',
    latitude: 40.7128,
    longitude: -74.0060,
    pictures: [],
    bookingLink: '',
    minimumDuration: '1 hour',
    price: 30,
    currency: 'USD',
    summary: 'Another test activity',
    selected: false,
  },
];

const mockOnSelect = jest.fn();

describe('ActivitiesTab', () => {
  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders activities correctly', () => {
    render(<ActivitiesTab activities={mockActivities} onSelect={mockOnSelect} />);

    expect(screen.getByText('Activities')).toBeInTheDocument();
    expect(screen.getByText('Choose from 2 available activities for your trip')).toBeInTheDocument();
    expect(screen.getByTestId('activity-card-activity-1')).toBeInTheDocument();
    expect(screen.getByTestId('activity-card-activity-2')).toBeInTheDocument();
  });

  it('shows empty state when no activities', () => {
    render(<ActivitiesTab activities={[]} onSelect={mockOnSelect} />);

    expect(screen.getByText('No Activities Available')).toBeInTheDocument();
    expect(screen.getByText('There are no activities available for this itinerary yet.')).toBeInTheDocument();
  });

  it('separates selected and available activities', () => {
    render(<ActivitiesTab activities={mockActivities} onSelect={mockOnSelect} />);

    expect(screen.getByText('Selected Activities')).toBeInTheDocument();
    expect(screen.getByText('Available Activities')).toBeInTheDocument();
    expect(screen.getByText('1 selected')).toBeInTheDocument();
    expect(screen.getByText('1 available')).toBeInTheDocument();
  });
});