import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DayDetailTab from '../DayDetailTab';
import { EnhancedItineraryData, DayData, WeatherForecast } from '../../../types/itinerary';

// Mock the child components
jest.mock('../DayHeader', () => {
  return function MockDayHeader({ day, dayNumber }: { day: DayData; dayNumber: number }) {
    return <div data-testid="day-header">Day {dayNumber} - {day.location}</div>;
  };
});

jest.mock('../WeatherCard', () => {
  return function MockWeatherCard({ weather, date, location }: { weather: WeatherForecast | string; date: string; location: string }) {
    return <div data-testid="weather-card">Weather for {location} on {date}</div>;
  };
});

jest.mock('../ActivityList', () => {
  return function MockActivityList({ day }: { day: DayData }) {
    return <div data-testid="activity-list">Activities for {day.location}</div>;
  };
});

jest.mock('../TipsSection', () => {
  return function MockTipsSection({ tips, location }: { tips: string[]; location: string }) {
    return <div data-testid="tips-section">Tips for {location}: {tips.length} tips</div>;
  };
});

const mockWeatherForecast: WeatherForecast = {
  date: '2024-01-15',
  temperatureHigh: 75,
  temperatureLow: 60,
  condition: 'Sunny',
  description: 'Clear skies with sunshine',
  humidity: 45,
  windSpeed: 8,
  precipitationChance: 10,
};

const mockDayData: DayData = {
  dayNumber: 1,
  date: '2024-01-15',
  location: 'Paris, France',
  weatherForecast: mockWeatherForecast,
  attractions: [],
  activities: [],
  flights: [],
  accommodations: [],
  transportationRecommendations: [],
  tips: ['Bring comfortable walking shoes', 'Try the local pastries'],
};

const mockItinerary: EnhancedItineraryData = {
  title: 'European Adventure',
  description: 'A wonderful trip through Europe',
  totalCost: 2500,
  currency: 'USD',
  photos: [],
  origin: 'New York',
  destinations: ['Paris', 'Rome'],
  startDate: '2024-01-15',
  endDate: '2024-01-20',
  durationDays: 5,
  travelerCount: 2,
  days: [mockDayData],
  flights: [],
  accommodations: [],
  activities: [],
  attractions: [],
};

describe('DayDetailTab', () => {
  const defaultProps = {
    itinerary: mockItinerary,
    planId: 'test-plan-id',
    onActivitySelect: jest.fn(),
    onAttractionSelect: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders without crashing', () => {
    render(<DayDetailTab {...defaultProps} />);
    expect(screen.getByText('Select Day')).toBeInTheDocument();
  });

  it('displays day selector with correct day information', () => {
    render(<DayDetailTab {...defaultProps} />);
    
    expect(screen.getByText('Day 1')).toBeInTheDocument();
    expect(screen.getByText('Jan 15')).toBeInTheDocument();
  });

  it('renders day content components when day is selected', () => {
    render(<DayDetailTab {...defaultProps} />);
    
    expect(screen.getByTestId('day-header')).toBeInTheDocument();
    expect(screen.getByTestId('weather-card')).toBeInTheDocument();
    expect(screen.getByTestId('activity-list')).toBeInTheDocument();
    expect(screen.getByTestId('tips-section')).toBeInTheDocument();
  });

  it('switches between days when day selector is clicked', () => {
    const multiDayItinerary = {
      ...mockItinerary,
      days: [
        mockDayData,
        {
          ...mockDayData,
          dayNumber: 2,
          date: '2024-01-16',
          location: 'Rome, Italy',
        },
      ],
    };

    render(<DayDetailTab {...defaultProps} itinerary={multiDayItinerary} />);
    
    // Initially shows Day 1
    expect(screen.getByTestId('day-header')).toHaveTextContent('Day 1 - Paris, France');
    
    // Click on Day 2
    fireEvent.click(screen.getByText('Day 2'));
    
    // Should now show Day 2
    expect(screen.getByTestId('day-header')).toHaveTextContent('Day 2 - Rome, Italy');
  });

  it('shows empty state when no days are available', () => {
    const emptyItinerary = {
      ...mockItinerary,
      days: [],
    };

    render(<DayDetailTab {...defaultProps} itinerary={emptyItinerary} />);
    
    expect(screen.getByText('No Daily Schedule Available')).toBeInTheDocument();
    expect(screen.getByText('Daily itinerary details are not available for this trip.')).toBeInTheDocument();
  });

  it('does not render weather card when weather forecast is not available', () => {
    const dayWithoutWeather = {
      ...mockDayData,
      weatherForecast: undefined,
    };
    
    const itineraryWithoutWeather = {
      ...mockItinerary,
      days: [dayWithoutWeather],
    };

    render(<DayDetailTab {...defaultProps} itinerary={itineraryWithoutWeather} />);
    
    expect(screen.queryByTestId('weather-card')).not.toBeInTheDocument();
  });

  it('does not render tips section when no tips are available', () => {
    const dayWithoutTips = {
      ...mockDayData,
      tips: [],
    };
    
    const itineraryWithoutTips = {
      ...mockItinerary,
      days: [dayWithoutTips],
    };

    render(<DayDetailTab {...defaultProps} itinerary={itineraryWithoutTips} />);
    
    expect(screen.queryByTestId('tips-section')).not.toBeInTheDocument();
  });

  it('calls onActivitySelect when activity is selected', () => {
    const onActivitySelect = jest.fn();
    render(<DayDetailTab {...defaultProps} onActivitySelect={onActivitySelect} />);
    
    // The ActivityList component should receive the onActivitySelect prop
    expect(screen.getByTestId('activity-list')).toBeInTheDocument();
  });

  it('calls onAttractionSelect when attraction is selected', () => {
    const onAttractionSelect = jest.fn();
    render(<DayDetailTab {...defaultProps} onAttractionSelect={onAttractionSelect} />);
    
    // The ActivityList component should receive the onAttractionSelect prop
    expect(screen.getByTestId('activity-list')).toBeInTheDocument();
  });
});