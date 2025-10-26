import React from 'react';
import { render, screen } from '@testing-library/react';
import ItineraryHeader from '../ItineraryHeader';
import { EnhancedItineraryData } from '../../../types/itinerary';

// Mock the subcomponents to avoid complex rendering issues in tests
jest.mock('../PhotoGallery', () => {
  return function MockPhotoGallery({ photos, title }: { photos: string[]; title?: string }) {
    return <div data-testid="photo-gallery">{title} - {photos.length} photos</div>;
  };
});

jest.mock('../TripSummary', () => {
  return function MockTripSummary({ itinerary }: { itinerary: EnhancedItineraryData }) {
    return <div data-testid="trip-summary">{itinerary.title} Summary</div>;
  };
});

jest.mock('../DestinationTimeline', () => {
  return function MockDestinationTimeline({ destinations }: { destinations: string[] }) {
    return <div data-testid="destination-timeline">{destinations.length} destinations</div>;
  };
});

const mockItinerary: EnhancedItineraryData = {
  title: 'Amazing European Adventure',
  description: 'A wonderful trip through Europe',
  totalCost: 5000,
  currency: 'USD',
  photos: ['photo1.jpg', 'photo2.jpg', 'photo3.jpg'],
  origin: 'New York',
  destinations: ['Paris', 'Rome', 'Barcelona'],
  startDate: '2024-06-01',
  endDate: '2024-06-15',
  durationDays: 14,
  travelerCount: 2,
  days: [],
  flights: [],
  accommodations: [],
  activities: [],
  attractions: [],
};

describe('ItineraryHeader', () => {
  it('renders without crashing', () => {
    render(<ItineraryHeader itinerary={mockItinerary} />);
    
    expect(screen.getByTestId('photo-gallery')).toBeInTheDocument();
    expect(screen.getByTestId('trip-summary')).toBeInTheDocument();
    expect(screen.getByTestId('destination-timeline')).toBeInTheDocument();
  });

  it('displays photo gallery with correct title', () => {
    render(<ItineraryHeader itinerary={mockItinerary} />);
    
    expect(screen.getByTestId('photo-gallery')).toHaveTextContent('Amazing European Adventure - Photo Gallery - 3 photos');
  });

  it('displays trip summary with correct title', () => {
    render(<ItineraryHeader itinerary={mockItinerary} />);
    
    expect(screen.getByTestId('trip-summary')).toHaveTextContent('Amazing European Adventure Summary');
  });

  it('displays destination timeline with correct count', () => {
    render(<ItineraryHeader itinerary={mockItinerary} />);
    
    expect(screen.getByTestId('destination-timeline')).toHaveTextContent('3 destinations');
  });

  it('renders highlights section when highlights are provided', () => {
    const itineraryWithHighlights = {
      ...mockItinerary,
      highlights: [
        { title: 'Best Views', description: 'Amazing city views', icon: '🏙️' },
        { title: 'Great Food', description: 'Local cuisine', icon: '🍝' },
      ],
    };

    render(<ItineraryHeader itinerary={itineraryWithHighlights} />);
    
    expect(screen.getByText('Trip Highlights')).toBeInTheDocument();
    expect(screen.getByText('Best Views')).toBeInTheDocument();
    expect(screen.getByText('Great Food')).toBeInTheDocument();
  });

  it('renders cost breakdown section when cost breakdown is provided', () => {
    const itineraryWithCostBreakdown = {
      ...mockItinerary,
      cost_breakdown: {
        flights: 2000,
        accommodations: 1500,
        activities: 800,
        attractions: 500,
        transportation: 200,
        total: 5000,
        currency: 'USD',
      },
    };

    render(<ItineraryHeader itinerary={itineraryWithCostBreakdown} />);
    
    expect(screen.getByText('Cost Breakdown')).toBeInTheDocument();
    expect(screen.getByText('Total Trip Cost')).toBeInTheDocument();
    expect(screen.getByText('$5,000 USD')).toBeInTheDocument();
  });
});