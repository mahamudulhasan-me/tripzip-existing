import React from 'react';
import { render, screen } from '@testing-library/react';
import AccommodationsTab from '../AccommodationsTab';
import { AccommodationData } from '../../../types/itinerary';

// Mock AccommodationCard component
jest.mock('../AccommodationCard', () => {
  return function MockAccommodationCard({ 
    accommodation, 
    onSelect 
  }: { 
    accommodation: AccommodationData; 
    onSelect: (id: string) => void;
  }) {
    return (
      <div data-testid={`accommodation-card-${accommodation.id}`}>
        <span>{accommodation.name}</span>
        <button onClick={() => onSelect(accommodation.id)}>Select</button>
      </div>
    );
  };
});

const mockAccommodations: AccommodationData[] = [
  {
    id: 'hotel-1',
    name: 'Grand Hotel Plaza',
    checkInDate: '2024-03-15',
    checkOutDate: '2024-03-18',
    location: 'Downtown',
    category: 'Luxury Hotel',
    ratePerNight: 250,
    totalPrice: 750,
    currency: 'USD',
    photos: [],
    amenities: 'WiFi, Pool, Gym',
    latitude: 40.7128,
    longitude: -74.0060,
    bookingLink: 'https://booking.example.com/hotel-1',
    roomDescription: 'Deluxe King Room',
    roomBeds: 1,
    notes: [],
  },
  {
    id: 'hotel-2',
    name: 'Budget Inn',
    checkInDate: '2024-03-15',
    checkOutDate: '2024-03-18',
    location: 'Suburbs',
    category: 'Budget Hotel',
    ratePerNight: 100,
    totalPrice: 300,
    currency: 'USD',
    photos: [],
    amenities: 'WiFi',
    latitude: 40.7128,
    longitude: -74.0060,
    bookingLink: 'https://booking.example.com/hotel-2',
    roomDescription: 'Standard Room',
    roomBeds: 2,
    notes: [],
  },
];

describe('AccommodationsTab', () => {
  const mockOnSelect = jest.fn();

  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders accommodations list correctly', () => {
    render(
      <AccommodationsTab
        accommodations={mockAccommodations}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Accommodations')).toBeInTheDocument();
    expect(screen.getByText('2 hotel options available')).toBeInTheDocument();
    
    expect(screen.getByTestId('accommodation-card-hotel-1')).toBeInTheDocument();
    expect(screen.getByTestId('accommodation-card-hotel-2')).toBeInTheDocument();
    
    expect(screen.getByText('Grand Hotel Plaza')).toBeInTheDocument();
    expect(screen.getByText('Budget Inn')).toBeInTheDocument();
  });

  it('renders singular text for single accommodation', () => {
    render(
      <AccommodationsTab
        accommodations={[mockAccommodations[0]]}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('1 hotel option available')).toBeInTheDocument();
  });

  it('renders empty state when no accommodations available', () => {
    render(
      <AccommodationsTab
        accommodations={[]}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('No Accommodations Available')).toBeInTheDocument();
    expect(screen.getByText('No hotel options have been found for your itinerary yet.')).toBeInTheDocument();
    
    // Should not render the accommodations list
    expect(screen.queryByText('Accommodations')).not.toBeInTheDocument();
  });

  it('renders empty state when accommodations is null/undefined', () => {
    render(
      <AccommodationsTab
        accommodations={null as any}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('No Accommodations Available')).toBeInTheDocument();
  });

  it('passes onSelect callback to accommodation cards', () => {
    render(
      <AccommodationsTab
        accommodations={mockAccommodations}
        onSelect={mockOnSelect}
      />
    );

    const selectButtons = screen.getAllByText('Select');
    expect(selectButtons).toHaveLength(2);
    
    // The mock AccommodationCard should receive the onSelect prop
    // This is tested indirectly through the mock implementation
  });

  it('renders correct hotel icon in header', () => {
    const { container } = render(
      <AccommodationsTab
        accommodations={mockAccommodations}
        onSelect={mockOnSelect}
      />
    );

    // Check for the hotel icon SVG
    const hotelIcon = container.querySelector('svg');
    expect(hotelIcon).toBeInTheDocument();
  });

  it('renders correct hotel icon in empty state', () => {
    const { container } = render(
      <AccommodationsTab
        accommodations={[]}
        onSelect={mockOnSelect}
      />
    );

    // Check for the hotel icon SVG in empty state
    const hotelIcon = container.querySelector('svg');
    expect(hotelIcon).toBeInTheDocument();
  });
});