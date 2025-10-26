import React from 'react';
import { render, screen } from '@testing-library/react';
import DayByDayPreview from '../DayByDayPreview';
import { EnhancedItineraryData, DayData } from '../../../types/itinerary';

const mockDay: DayData = {
  dayNumber: 1,
  date: '2024-06-01',
  location: 'Paris',
  weatherForecast: {
    date: '2024-06-01',
    temperatureHigh: 25,
    temperatureLow: 15,
    condition: 'Sunny',
    description: 'Clear skies'
  },
  attractions: [
    {
      id: '1',
      name: 'Eiffel Tower',
      latitude: 48.8584,
      longitude: 2.2945,
      pictures: [],
      bookingLink: 'https://example.com',
      summary: 'Iconic tower'
    }
  ],
  activities: [
    {
      id: '1',
      name: 'Seine River Cruise',
      date: '2024-06-01',
      latitude: 48.8566,
      longitude: 2.3522,
      pictures: [],
      bookingLink: 'https://example.com',
      minimumDuration: '2 hours',
      price: 30,
      currency: 'USD',
      summary: 'Scenic cruise'
    }
  ],
  flights: [],
  accommodations: [
    {
      id: '1',
      name: 'Hotel Paris',
      checkInDate: '2024-06-01',
      checkOutDate: '2024-06-02',
      location: 'Paris',
      category: 'Hotel',
      ratePerNight: 150,
      totalPrice: 150,
      currency: 'USD',
      photos: [],
      amenities: 'WiFi',
      latitude: 48.8566,
      longitude: 2.3522,
      bookingLink: 'https://example.com',
      roomDescription: 'Standard Room',
      roomBeds: 1,
      notes: []
    }
  ],
  transportationRecommendations: [],
  tips: ['Bring comfortable shoes', 'Book tickets in advance']
};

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
  days: [mockDay],
  flights: [],
  accommodations: [],
  activities: [],
  attractions: []
};

describe('DayByDayPreview', () => {
  it('renders without crashing', () => {
    render(<DayByDayPreview itinerary={mockItinerary} />);
    expect(screen.getByText('Daily Schedule Preview')).toBeInTheDocument();
  });

  it('displays day information', () => {
    render(<DayByDayPreview itinerary={mockItinerary} />);
    expect(screen.getByText('Day 1')).toBeInTheDocument();
    expect(screen.getByText('June 1, 2024')).toBeInTheDocument();
    expect(screen.getByText('Paris')).toBeInTheDocument();
  });

  it('displays activity and attraction counts', () => {
    render(<DayByDayPreview itinerary={mockItinerary} />);
    expect(screen.getByText('1 activities')).toBeInTheDocument();
    expect(screen.getByText('1 attractions')).toBeInTheDocument();
    expect(screen.getByText('1 hotels')).toBeInTheDocument();
  });

  it('displays weather information', () => {
    render(<DayByDayPreview itinerary={mockItinerary} />);
    expect(screen.getByText('25°/15° - Sunny')).toBeInTheDocument();
  });

  it('displays tips information', () => {
    render(<DayByDayPreview itinerary={mockItinerary} />);
    expect(screen.getByText('2 travel tips available')).toBeInTheDocument();
  });

  it('shows placeholder when no days are available', () => {
    const emptyItinerary: EnhancedItineraryData = {
      ...mockItinerary,
      days: []
    };
    
    render(<DayByDayPreview itinerary={emptyItinerary} />);
    expect(screen.getByText('Daily Schedule')).toBeInTheDocument();
    expect(screen.getByText('Detailed schedule coming soon')).toBeInTheDocument();
    expect(screen.getByText('Your daily itinerary is being finalized')).toBeInTheDocument();
  });

  it('shows "show more" indicator when more than 3 days', () => {
    const multiDayItinerary: EnhancedItineraryData = {
      ...mockItinerary,
      days: [
        { ...mockDay, dayNumber: 1 },
        { ...mockDay, dayNumber: 2 },
        { ...mockDay, dayNumber: 3 },
        { ...mockDay, dayNumber: 4 },
        { ...mockDay, dayNumber: 5 }
      ]
    };
    
    render(<DayByDayPreview itinerary={multiDayItinerary} />);
    expect(screen.getByText('And 2 more days...')).toBeInTheDocument();
  });
});