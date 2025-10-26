import React from 'react';
import { WeatherCardProps, WeatherForecast } from '../../types/itinerary';
import { WeatherIcon } from '../../utils/visualIndicators';

const WeatherCard: React.FC<WeatherCardProps> = ({ weather, date, location }) => {
  // Handle both string and WeatherForecast object types
  const isWeatherObject = (weather: WeatherForecast | string): weather is WeatherForecast => {
    return typeof weather === 'object' && weather !== null;
  };

  const getTemperatureColor = (temp: number) => {
    if (temp >= 80) return 'text-red-600';
    if (temp >= 70) return 'text-orange-500';
    if (temp >= 60) return 'text-yellow-500';
    if (temp >= 50) return 'text-green-500';
    if (temp >= 40) return 'text-blue-500';
    return 'text-blue-700';
  };

  const formatTemperature = (temp: number) => {
    return `${Math.round(temp)}°`;
  };

  const formatDateForWeather = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  if (isWeatherObject(weather)) {
    // Handle structured weather data
    return (
      <div className="weather-card p-4 sm:p-6 hover-glow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="weather-icon p-2 bg-white bg-opacity-50 rounded-full">
              <WeatherIcon condition={weather.condition} size="lg" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 flex items-center">
                Weather Forecast
                <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
                  Live
                </span>
              </h3>
              <p className="text-sm text-secondary-600">{location} • {formatDateForWeather(date)}</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`text-3xl font-bold ${getTemperatureColor(weather.temperatureHigh)}`}>
              {formatTemperature(weather.temperatureHigh)}
            </div>
            <div className="text-sm text-secondary-600">
              Low: <span className={getTemperatureColor(weather.temperatureLow)}>{formatTemperature(weather.temperatureLow)}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          <div className="text-center bg-white bg-opacity-50 rounded-lg p-3">
            <div className="text-xs text-secondary-600 mb-1 uppercase tracking-wide">Condition</div>
            <div className="font-medium text-secondary-900">{weather.condition}</div>
          </div>
          
          {weather.humidity && (
            <div className="text-center bg-white bg-opacity-50 rounded-lg p-3">
              <div className="text-xs text-secondary-600 mb-1 uppercase tracking-wide">Humidity</div>
              <div className="font-medium text-secondary-900 flex items-center justify-center">
                <svg className="w-4 h-4 mr-1 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2C5.58 2 2 5.58 2 10s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" clipRule="evenodd" />
                </svg>
                {weather.humidity}%
              </div>
            </div>
          )}
          
          {weather.windSpeed && (
            <div className="text-center bg-white bg-opacity-50 rounded-lg p-3">
              <div className="text-xs text-secondary-600 mb-1 uppercase tracking-wide">Wind</div>
              <div className="font-medium text-secondary-900 flex items-center justify-center">
                <svg className="w-4 h-4 mr-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h4l4 4" />
                </svg>
                {weather.windSpeed} mph
              </div>
            </div>
          )}
          
          {weather.precipitationChance && (
            <div className="text-center bg-white bg-opacity-50 rounded-lg p-3">
              <div className="text-xs text-secondary-600 mb-1 uppercase tracking-wide">Rain</div>
              <div className="font-medium text-secondary-900 flex items-center justify-center">
                <svg className="w-4 h-4 mr-1 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
                {weather.precipitationChance}%
              </div>
            </div>
          )}
        </div>

        {weather.description && (
          <div className="mt-4 p-3 bg-white bg-opacity-70 rounded-lg border border-blue-200">
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-secondary-700">{weather.description}</p>
            </div>
          </div>
        )}
      </div>
    );
  } else {
    // Handle simple string weather data
    return (
      <div className="weather-card p-4 sm:p-6 hover-glow">
        <div className="flex items-center space-x-3">
          <div className="weather-icon p-2 bg-white bg-opacity-50 rounded-full">
            <WeatherIcon condition={weather} size="lg" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-secondary-900 flex items-center">
              Weather Forecast
              <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
                Live
              </span>
            </h3>
            <p className="text-sm text-secondary-600 mb-2">{location} • {formatDateForWeather(date)}</p>
            <div className="bg-white bg-opacity-70 rounded-lg p-3 border border-blue-200">
              <div className="flex items-start space-x-2">
                <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-secondary-700">{weather}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default WeatherCard;