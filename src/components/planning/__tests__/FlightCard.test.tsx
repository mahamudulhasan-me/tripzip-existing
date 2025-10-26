import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FlightCard from '../FlightCard';
import { FlightData } from '../../../types/itinerary';

const mockFlight: FlightData = {
  id: 'flight-1',
  flightNumber: 'AA123',
  origin: 'NYC',
  destination: 'LAX',
  departureDate: '2024-03-15T08:00:00Z',
  arrivalDate: '2024-03-15T11:30:00Z',
  airline: 'American Airlines',
  price: 299,
  currency: 'USD',
  duration: '5h 30m',
  stops: 0,
  cabinClass: 'Economy',
  bookingLink: 'https://example.com/book',
  summary: 'Direct flight with good timing',
  selected: false,
};

const mockFlightWithLayovers: FlightData = {
  ...mockFlight,
  id: 'flight-2',
  stops: 2,
  layoverDetails: [
    { airport: 'ORD', duration: '1h 30m', city: 'Chicago' },
    { airport: 'DEN', duration: '45m', city: 'Denver' },
  ],
};

describe('FlightCard', () => {
  const mockOnSelect = jest.fn();

  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders flight information correctly', () => {
    render(<FlightCard flight={mockFlight} onSelect={mockOnSelect} />);

    expect(screen.getByText('American Airlines')).toBeInTheDocument();
    expect(screen.getByText('AA123')).toBeInTheDocument();
    expect(screen.getByText('Economy')).toBeInTheDocument();
    expect(screen.getByText('$299')).toBeInTheDocument();
    expect(screen.getByText('5h 30m')).toBeInTheDocument();
    expect(screen.getByText('NYC')).toBeInTheDocument();
    expect(screen.getByText('LAX')).toBeInTheDocument();
  });

  it('displays layover information when flight has stops', () => {
    render(<FlightCard flight={mockFlightWithLayovers} onSelect={mockOnSelect} />);

    expect(screen.getByText('2 stops')).toBeInTheDocument();
    expect(screen.getByText('Layovers (2)')).toBeInTheDocument();
    expect(screen.getByText('ORD')).toBeInTheDocument();
    expect(screen.getByText('(Chicago)')).toBeInTheDocument();
    expect(screen.getByText('DEN')).toBeInTheDocument();
    expect(screen.getByText('(Denver)')).toBeInTheDocument();
  });

  it('calls onSelect when select button is clicked', () => {
    render(<FlightCard flight={mockFlight} onSelect={mockOnSelect} />);

    const selectButton = screen.getByText('Select Flight');
    fireEvent.click(selectButton);

    expect(mockOnSelect).toHaveBeenCalledWith('flight-1');
  });

  it('shows selected state correctly', () => {
    const selectedFlight = { ...mockFlight, selected: true };
    render(<FlightCard flight={selectedFlight} onSelect={mockOnSelect} />);

    expect(screen.getByText('Selected')).toBeInTheDocument();
    expect(screen.queryByText('Select Flight')).not.toBeInTheDocument();
  });

  it('opens booking link in new tab when book now is clicked', () => {
    const mockOpen = jest.fn();
    window.open = mockOpen;

    render(<FlightCard flight={mockFlight} onSelect={mockOnSelect} />);

    const bookButton = screen.getByText('Book Now');
    fireEvent.click(bookButton);

    expect(mockOpen).toHaveBeenCalledWith(
      'https://example.com/book',
      '_blank',
      'noopener,noreferrer'
    );
  });

  it('does not show booking link when showBookingLink is false', () => {
    render(
      <FlightCard flight={mockFlight} onSelect={mockOnSelect} showBookingLink={false} />
    );

    expect(screen.queryByText('Book Now')).not.toBeInTheDocument();
  });

  it('displays flight summary when provided', () => {
    render(<FlightCard flight={mockFlight} onSelect={mockOnSelect} />);

    expect(screen.getByText('Direct flight with good timing')).toBeInTheDocument();
  });
});