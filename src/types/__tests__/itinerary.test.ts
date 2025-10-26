// Test file to verify TypeScript interfaces are working correctly
import {
  EnhancedItineraryData,
  FlightData,
  AccommodationData,
  ActivityData,
  AttractionData,
  DayData,
  WeatherForecast,
  CostBreakdown,
  TripHighlight,
} from '../itinerary';

describe('Itinerary TypeScript Interfaces', () => {
  it('should create a valid FlightData object', () => {
    const flight: FlightData = {
      id: 'flight-1',
      flightNumber: 'AA123',
      origin: 'NYC',
      destination: 'LAX',
      departureDate: '2024-01-01',
      arrivalDate: '2024-01-01',
      airline: 'American Airlines',
      price: 299,
      currency: 'USD',
      duration: '5h 30m',
      stops: 0,
      bookingLink: 'https://example.com',
      summary: 'Direct flight from NYC to LAX',
      selected: false,
    };

    expect(flight.id).toBe('flight-1');
    expect(flight.airline).toBe('American Airlines');
    expect(flight.selected).toBe(false);
  });

  it('should create a valid AccommodationData object', () => {
    const accommodation: AccommodationData = {
      id: 'hotel-1',
      name: 'Grand Hotel',
      checkInDate: '2024-01-01',
      checkOutDate: '2024-01-03',
      location: 'Downtown',
      category: 'Luxury',
      ratePerNight: 200,
      totalPrice: 400,
      currency: 'USD',
      photos: ['photo1.jpg', 'photo2.jpg'],
      amenities: 'WiFi, Pool, Gym',
      latitude: 40.7128,
      longitude: -74.006,
      bookingLink: 'https://example.com',
      roomDescription: 'Deluxe King Room',
      roomBeds: 1,
      notes: ['Great location', 'Excellent service'],
    };

    expect(accommodation.name).toBe('Grand Hotel');
    expect(accommodation.photos).toHaveLength(2);
    expect(accommodation.notes).toContain('Great location');
  });

  it('should create a valid ActivityData object', () => {
    const activity: ActivityData = {
      id: 'activity-1',
      name: 'City Tour',
      date: '2024-01-01',
      latitude: 40.7128,
      longitude: -74.006,
      pictures: ['pic1.jpg'],
      bookingLink: 'https://example.com',
      minimumDuration: '3h',
      price: 50,
      currency: 'USD',
      summary: 'Guided city tour',
    };

    expect(activity.name).toBe('City Tour');
    expect(activity.minimumDuration).toBe('3h');
    expect(activity.price).toBe(50);
  });

  it('should create a valid WeatherForecast object', () => {
    const weather: WeatherForecast = {
      date: '2024-01-01',
      temperatureHigh: 75,
      temperatureLow: 60,
      condition: 'Sunny',
      description: 'Clear skies',
    };

    expect(weather.condition).toBe('Sunny');
    expect(weather.temperatureHigh).toBe(75);
  });

  it('should create a valid EnhancedItineraryData object', () => {
    const itinerary: EnhancedItineraryData = {
      title: 'Amazing Trip',
      description: 'A wonderful vacation',
      totalCost: 2000,
      currency: 'USD',
      photos: ['trip1.jpg', 'trip2.jpg'],
      origin: 'NYC',
      destinations: ['Paris', 'London'],
      startDate: '2024-01-01',
      endDate: '2024-01-07',
      durationDays: 7,
      travelerCount: 2,
      days: [],
      flights: [],
      accommodations: [],
      activities: [],
      attractions: [],
    };

    expect(itinerary.title).toBe('Amazing Trip');
    expect(itinerary.destinations).toContain('Paris');
    expect(itinerary.durationDays).toBe(7);
    expect(itinerary.travelerCount).toBe(2);
  });

  it('should handle optional fields correctly', () => {
    const flight: FlightData = {
      id: 'flight-1',
      flightNumber: 'AA123',
      origin: 'NYC',
      destination: 'LAX',
      departureDate: '2024-01-01',
      arrivalDate: '2024-01-01',
      airline: 'American Airlines',
      price: 299,
      currency: 'USD',
      duration: '5h 30m',
      stops: 0,
      bookingLink: 'https://example.com',
      summary: 'Direct flight from NYC to LAX',
      // selected is optional and not provided
    };

    expect(flight.selected).toBeUndefined();
    expect(flight.cabinClass).toBeUndefined();
    expect(flight.layoverDetails).toBeUndefined();
  });
});
