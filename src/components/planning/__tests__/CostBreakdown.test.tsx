import React from 'react';
import { render, screen } from '@testing-library/react';
import CostBreakdown from '../CostBreakdown';
import { EnhancedItineraryData } from '../../../types/itinerary';

const mockItinerary: EnhancedItineraryData = {
  title: 'Test Trip',
  description: 'A test trip',
  totalCost: 2500,
  currency: 'USD',
  photos: [],
  origin: 'New York',
  destinations: ['Paris'],
  startDate: '2024-06-01',
  endDate: '2024-06-10',
  durationDays: 9,
  travelerCount: 2,
  days: [],
  flights: [
    {
      id: '1',
      flightNumber: 'AA123',
      origin: 'NYC',
      destination: 'PAR',
      departureDate: '2024-06-01',
      arrivalDate: '2024-06-01',
      airline: 'American Airlines',
      price: 800,
      currency: 'USD',
      duration: '7h 30m',
      stops: 0,
      cabinClass: 'Economy',
      bookingLink: 'https://example.com',
      summary: 'Direct flight',
      selected: true
    }
  ],
  accommodations: [
    {
      id: '1',
      name: 'Test Hotel',
      checkInDate: '2024-06-01',
      checkOutDate: '2024-06-05',
      location: 'Paris',
      category: 'Hotel',
      ratePerNight: 150,
      totalPrice: 600,
      currency: 'USD',
      photos: [],
      amenities: 'WiFi, Pool',
      latitude: 48.8566,
      longitude: 2.3522,
      bookingLink: 'https://example.com',
      roomDescription: 'Standard Room',
      roomBeds: 1,
      notes: [],
      selected: true
    }
  ],
  activities: [],
  attractions: []
};

describe('CostBreakdown', () => {
  it('renders without crashing', () => {
    render(<CostBreakdown itinerary={mockItinerary} />);
    expect(screen.getByText('Cost Breakdown')).toBeInTheDocument();
  });

  it('displays total cost', () => {
    render(<CostBreakdown itinerary={mockItinerary} />);
    expect(screen.getByText('Total Cost')).toBeInTheDocument();
    expect(screen.getByText('$2,500')).toBeInTheDocument();
  });

  it('displays flights cost when selected flights exist', () => {
    render(<CostBreakdown itinerary={mockItinerary} />);
    expect(screen.getByText('Flights')).toBeInTheDocument();
    expect(screen.getByText('$800')).toBeInTheDocument();
  });

  it('displays accommodations cost when selected accommodations exist', () => {
    render(<CostBreakdown itinerary={mockItinerary} />);
    expect(screen.getByText('Hotels')).toBeInTheDocument();
    expect(screen.getByText('$600')).toBeInTheDocument();
  });

  it('displays cost per person when multiple travelers', () => {
    render(<CostBreakdown itinerary={mockItinerary} />);
    expect(screen.getByText(/\$1,250\s+per person/)).toBeInTheDocument();
  });

  it('displays cost per day', () => {
    render(<CostBreakdown itinerary={mockItinerary} />);
    expect(screen.getByText(/\$277\.78\s+per day/)).toBeInTheDocument();
  });

  it('does not render when total cost is zero', () => {
    const emptyItinerary: EnhancedItineraryData = {
      ...mockItinerary,
      totalCost: 0,
      flights: [],
      accommodations: []
    };
    
    const { container } = render(<CostBreakdown itinerary={emptyItinerary} />);
    expect(container.firstChild).toBeNull();
  });
});