import React from 'react';
import { render, screen } from '@testing-library/react';
import TripHighlights from '../TripHighlights';
import { EnhancedItineraryData } from '../../../types/itinerary';

const mockItinerary: EnhancedItineraryData = {
  title: 'Test Trip',
  description: 'A test trip',
  totalCost: 2500,
  currency: 'USD',
  photos: ['photo1.jpg', 'photo2.jpg'],
  origin: 'New York',
  destinations: ['Paris', 'London'],
  startDate: '2024-06-01',
  endDate: '2024-06-10',
  durationDays: 9,
  travelerCount: 2,
  days: [],
  flights: [],
  accommodations: [],
  activities: [
    {
      id: '1',
      name: 'Test Activity',
      date: '2024-06-02',
      latitude: 48.8566,
      longitude: 2.3522,
      pictures: [],
      bookingLink: 'https://example.com',
      minimumDuration: '2 hours',
      price: 50,
      currency: 'USD',
      summary: 'Test activity summary'
    }
  ],
  attractions: []
};

describe('TripHighlights', () => {
  it('renders without crashing', () => {
    render(<TripHighlights itinerary={mockItinerary} />);
    expect(screen.getByText('Trip Highlights')).toBeInTheDocument();
  });

  it('displays total cost highlight', () => {
    render(<TripHighlights itinerary={mockItinerary} />);
    expect(screen.getByText('$2,500')).toBeInTheDocument();
    expect(screen.getByText('Total Cost')).toBeInTheDocument();
  });

  it('displays duration highlight', () => {
    render(<TripHighlights itinerary={mockItinerary} />);
    expect(screen.getByText('9 days')).toBeInTheDocument();
    expect(screen.getByText('Duration')).toBeInTheDocument();
  });

  it('displays traveler count highlight', () => {
    render(<TripHighlights itinerary={mockItinerary} />);
    expect(screen.getByText('2 people')).toBeInTheDocument();
    expect(screen.getByText('Travelers')).toBeInTheDocument();
  });

  it('displays destinations highlight', () => {
    render(<TripHighlights itinerary={mockItinerary} />);
    expect(screen.getByText('2 cities')).toBeInTheDocument();
    expect(screen.getByText('Destinations')).toBeInTheDocument();
  });

  it('displays activities highlight', () => {
    render(<TripHighlights itinerary={mockItinerary} />);
    expect(screen.getByText('1 activities')).toBeInTheDocument();
    expect(screen.getByText('Activities')).toBeInTheDocument();
  });

  it('does not render when no highlights are available', () => {
    const emptyItinerary: EnhancedItineraryData = {
      ...mockItinerary,
      totalCost: 0,
      durationDays: 0,
      travelerCount: 0,
      destinations: [],
      activities: [],
      accommodations: []
    };
    
    const { container } = render(<TripHighlights itinerary={emptyItinerary} />);
    expect(container.firstChild).toBeNull();
  });
});