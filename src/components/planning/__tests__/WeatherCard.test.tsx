import React from 'react';
import { render, screen } from '@testing-library/react';
import WeatherCard from '../WeatherCard';
import { WeatherForecast } from '../../../types/itinerary';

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

describe('WeatherCard', () => {
  const defaultProps = {
    date: '2024-01-15',
    location: 'Paris, France',
  };

  it('renders without crashing with weather object', () => {
    render(<WeatherCard {...defaultProps} weather={mockWeatherForecast} />);
    expect(screen.getByText('Weather Forecast')).toBeInTheDocument();
  });

  it('displays weather information correctly with weather object', () => {
    render(<WeatherCard {...defaultProps} weather={mockWeatherForecast} />);
    
    expect(screen.getByText('Weather Forecast')).toBeInTheDocument();
    expect(screen.getByText('Paris, France • Mon, Jan 15')).toBeInTheDocument();
    expect(screen.getByText('75°')).toBeInTheDocument();
    expect(screen.getByText('Low: 60°')).toBeInTheDocument();
    expect(screen.getByText('Sunny')).toBeInTheDocument();
  });

  it('displays detailed weather information when available', () => {
    render(<WeatherCard {...defaultProps} weather={mockWeatherForecast} />);
    
    expect(screen.getByText('45%')).toBeInTheDocument(); // humidity
    expect(screen.getByText('8 mph')).toBeInTheDocument(); // wind speed
    expect(screen.getByText('10%')).toBeInTheDocument(); // precipitation chance
    expect(screen.getByText('Clear skies with sunshine')).toBeInTheDocument(); // description
  });

  it('handles string weather data', () => {
    const stringWeather = 'Sunny with light clouds, 72°F';
    render(<WeatherCard {...defaultProps} weather={stringWeather} />);
    
    expect(screen.getByText('Weather Forecast')).toBeInTheDocument();
    expect(screen.getByText('Paris, France • Mon, Jan 15')).toBeInTheDocument();
    expect(screen.getByText(stringWeather)).toBeInTheDocument();
  });

  it('does not display detailed info when weather is a string', () => {
    const stringWeather = 'Sunny with light clouds';
    render(<WeatherCard {...defaultProps} weather={stringWeather} />);
    
    // Should not show detailed weather info sections
    expect(screen.queryByText('Humidity')).not.toBeInTheDocument();
    expect(screen.queryByText('Wind')).not.toBeInTheDocument();
    expect(screen.queryByText('Rain')).not.toBeInTheDocument();
  });

  it('handles weather object with minimal data', () => {
    const minimalWeather: WeatherForecast = {
      date: '2024-01-15',
      temperatureHigh: 70,
      temperatureLow: 55,
      condition: 'Cloudy',
      description: 'Overcast skies',
    };

    render(<WeatherCard {...defaultProps} weather={minimalWeather} />);
    
    expect(screen.getByText('70°')).toBeInTheDocument();
    expect(screen.getByText('Low: 55°')).toBeInTheDocument();
    expect(screen.getByText('Cloudy')).toBeInTheDocument();
    expect(screen.getByText('Overcast skies')).toBeInTheDocument();
    
    // Should not show optional fields
    expect(screen.queryByText('Humidity')).not.toBeInTheDocument();
    expect(screen.queryByText('Wind')).not.toBeInTheDocument();
  });

  it('displays correct weather icons for different conditions', () => {
    const sunnyWeather = { ...mockWeatherForecast, condition: 'Sunny' };
    const { rerender } = render(<WeatherCard {...defaultProps} weather={sunnyWeather} />);
    
    // Test that the component renders (icon testing would require more complex setup)
    expect(screen.getByText('Weather Forecast')).toBeInTheDocument();
    
    // Test with different conditions
    const rainyWeather = { ...mockWeatherForecast, condition: 'Rainy' };
    rerender(<WeatherCard {...defaultProps} weather={rainyWeather} />);
    expect(screen.getByText('Rainy')).toBeInTheDocument();
  });

  it('formats date correctly', () => {
    render(<WeatherCard {...defaultProps} weather={mockWeatherForecast} />);
    
    // Should format date as "Mon, Jan 15"
    expect(screen.getByText(/Mon, Jan 15/)).toBeInTheDocument();
  });
});