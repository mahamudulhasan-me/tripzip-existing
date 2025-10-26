import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import AttractionsTab from '../AttractionsTab';
import { AttractionData } from '../../../types/itinerary';

// Mock the AttractionCard component
jest.mock('../AttractionCard', () => {
  return function MockAttractionCard({ attraction, onSelect }: { attraction: AttractionData; onSelect: (id: string) => void }) {
    return (
      <div data-testid={`attraction-card-${attraction.id}`}>
        <span>{attraction.name}</span>
        <button onClick={() => onSelect(attraction.id)}>Select</button>
      </div>
    );
  };
});

const mockAttractions: AttractionData[] = [
  {
    id: 'attraction-1',
    name: 'Selected Attraction',
    latitude: 40.7128,
    longitude: -74.0060,
    pictures: [],
    bookingLink: '',
    summary: 'Test attraction',
    selected: true,
  },
  {
    id: 'attraction-2',
    name: 'Available Attraction',
    latitude: 40.7128,
    longitude: -74.0060,
    pictures: [],
    bookingLink: '',
    summary: 'Another test attraction',
    selected: false,
  },
];

const mockOnSelect = jest.fn();

describe('AttractionsTab', () => {
  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders attractions correctly', () => {
    render(<AttractionsTab attractions={mockAttractions} onSelect={mockOnSelect} />);

    expect(screen.getByText('Attractions')).toBeInTheDocument();
    expect(screen.getByText('Discover 2 amazing attractions for your trip')).toBeInTheDocument();
    expect(screen.getByTestId('attraction-card-attraction-1')).toBeInTheDocument();
    expect(screen.getByTestId('attraction-card-attraction-2')).toBeInTheDocument();
  });

  it('shows empty state when no attractions', () => {
    render(<AttractionsTab attractions={[]} onSelect={mockOnSelect} />);

    expect(screen.getByText('No Attractions Available')).toBeInTheDocument();
    expect(screen.getByText('There are no attractions available for this itinerary yet.')).toBeInTheDocument();
  });

  it('separates selected and available attractions', () => {
    render(<AttractionsTab attractions={mockAttractions} onSelect={mockOnSelect} />);

    expect(screen.getByText('Selected Attractions')).toBeInTheDocument();
    expect(screen.getByText('Available Attractions')).toBeInTheDocument();
    expect(screen.getByText('1 selected')).toBeInTheDocument();
    expect(screen.getByText('1 available')).toBeInTheDocument();
  });
});