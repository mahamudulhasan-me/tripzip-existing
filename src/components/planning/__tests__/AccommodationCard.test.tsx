import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AccommodationCard from '../AccommodationCard';
import { AccommodationData } from '../../../types/itinerary';

// Mock PhotoGallery component
jest.mock('../PhotoGallery', () => {
  return function MockPhotoGallery({ photos, title }: { photos: string[]; title?: string }) {
    return (
      <div data-testid="photo-gallery">
        <span>Photos: {photos.length}</span>
        {title && <span>Title: {title}</span>}
      </div>
    );
  };
});

const mockAccommodation: AccommodationData = {
  id: 'hotel-1',
  name: 'Grand Hotel Plaza',
  checkInDate: '2024-03-15',
  checkOutDate: '2024-03-18',
  location: 'Downtown',
  address: '123 Main Street, City Center',
  category: 'Luxury Hotel',
  rating: 4.5,
  ratePerNight: 250,
  totalPrice: 750,
  currency: 'USD',
  photos: ['photo1.jpg', 'photo2.jpg', 'photo3.jpg'],
  amenities: 'WiFi, Pool, Gym, Spa, Restaurant, Room Service, Parking, Laundry, Air Conditioning, Concierge',
  latitude: 40.7128,
  longitude: -74.0060,
  bookingLink: 'https://booking.example.com/hotel-1',
  roomDescription: 'Deluxe King Room with City View',
  roomBedType: 'King',
  roomBeds: 1,
  notes: ['Free breakfast included', 'Late checkout available'],
  refundPolicy: 'Free cancellation up to 24 hours before check-in',
  selected: false,
};

describe('AccommodationCard', () => {
  const mockOnSelect = jest.fn();

  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders accommodation basic information correctly', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Grand Hotel Plaza')).toBeInTheDocument();
    expect(screen.getByText('Luxury Hotel')).toBeInTheDocument();
    expect(screen.getByText('123 Main Street, City Center')).toBeInTheDocument();
    expect(screen.getByText('4.5')).toBeInTheDocument();
    expect(screen.getByText('$750')).toBeInTheDocument();
    expect(screen.getByText('$250/night')).toBeInTheDocument();
  });

  it('renders photo gallery when photos are available', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByTestId('photo-gallery')).toBeInTheDocument();
    expect(screen.getByText('Photos: 3')).toBeInTheDocument();
    expect(screen.getByText('Title: Grand Hotel Plaza')).toBeInTheDocument();
  });

  it('renders check-in and check-out dates correctly', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Check-in')).toBeInTheDocument();
    expect(screen.getByText('Check-out')).toBeInTheDocument();
    // Dates should be formatted
    expect(screen.getByText(/Fri, Mar 15/)).toBeInTheDocument();
    expect(screen.getByText(/Mon, Mar 18/)).toBeInTheDocument();
  });

  it('renders room details when available', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Room Details')).toBeInTheDocument();
    expect(screen.getByText('Deluxe King Room with City View')).toBeInTheDocument();
    expect(screen.getByText('Bed Type')).toBeInTheDocument();
    expect(screen.getByText('King')).toBeInTheDocument();
    expect(screen.getByText('Number of Beds')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('renders amenities with show more/less functionality', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Amenities')).toBeInTheDocument();
    expect(screen.getByText('WiFi')).toBeInTheDocument();
    expect(screen.getByText('Pool')).toBeInTheDocument();
    expect(screen.getByText('Gym')).toBeInTheDocument();
    expect(screen.getByText('Spa')).toBeInTheDocument();
    expect(screen.getByText('Restaurant')).toBeInTheDocument();
    expect(screen.getByText('Room Service')).toBeInTheDocument();
    expect(screen.getByText('Parking')).toBeInTheDocument();
    
    // Should show first 8 amenities initially, Air Conditioning and Concierge should not be visible
    expect(screen.queryByText('Air Conditioning')).not.toBeInTheDocument();
    expect(screen.queryByText('Concierge')).not.toBeInTheDocument();
    
    // Click show more
    const showMoreButton = screen.getByText(/Show \d+ more amenities/);
    fireEvent.click(showMoreButton);
    
    expect(screen.getByText('Air Conditioning')).toBeInTheDocument();
    expect(screen.getByText('Concierge')).toBeInTheDocument();
    expect(screen.getByText('Show less')).toBeInTheDocument();
  });

  it('renders additional notes with show more/less functionality', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Additional Information')).toBeInTheDocument();
    expect(screen.getByText('Free breakfast included')).toBeInTheDocument();
    expect(screen.getByText('Late checkout available')).toBeInTheDocument();
  });

  it('renders refund policy when available', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Refund Policy')).toBeInTheDocument();
    expect(screen.getByText('Free cancellation up to 24 hours before check-in')).toBeInTheDocument();
  });

  it('handles selection correctly', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
      />
    );

    const selectButton = screen.getByText('Select Hotel');
    fireEvent.click(selectButton);

    expect(mockOnSelect).toHaveBeenCalledWith('hotel-1');
  });

  it('shows selected state correctly', () => {
    const selectedAccommodation = { ...mockAccommodation, selected: true };
    
    render(
      <AccommodationCard
        accommodation={selectedAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Selected')).toBeInTheDocument();
  });

  it('handles booking link correctly', () => {
    // Mock window.open
    const mockOpen = jest.fn();
    Object.defineProperty(window, 'open', {
      value: mockOpen,
      writable: true,
    });

    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
        showBookingLink={true}
      />
    );

    const bookButton = screen.getByText('Book Now');
    fireEvent.click(bookButton);

    expect(mockOpen).toHaveBeenCalledWith(
      'https://booking.example.com/hotel-1',
      '_blank',
      'noopener,noreferrer'
    );
  });

  it('hides booking link when showBookingLink is false', () => {
    render(
      <AccommodationCard
        accommodation={mockAccommodation}
        onSelect={mockOnSelect}
        showBookingLink={false}
      />
    );

    expect(screen.queryByText('Book Now')).not.toBeInTheDocument();
  });

  it('handles missing optional data gracefully', () => {
    const minimalAccommodation: AccommodationData = {
      id: 'hotel-2',
      name: 'Basic Hotel',
      checkInDate: '2024-03-15',
      checkOutDate: '2024-03-18',
      location: 'Downtown',
      category: 'Budget',
      ratePerNight: 100,
      totalPrice: 300,
      currency: 'USD',
      photos: [],
      amenities: '',
      latitude: 40.7128,
      longitude: -74.0060,
      bookingLink: '',
      roomDescription: '',
      roomBeds: 1,
      notes: [],
    };

    render(
      <AccommodationCard
        accommodation={minimalAccommodation}
        onSelect={mockOnSelect}
      />
    );

    expect(screen.getByText('Basic Hotel')).toBeInTheDocument();
    expect(screen.getByText('$300')).toBeInTheDocument();
    
    // Should not render optional sections
    expect(screen.queryByTestId('photo-gallery')).not.toBeInTheDocument();
    expect(screen.queryByText('Amenities')).not.toBeInTheDocument();
    expect(screen.queryByText('Additional Information')).not.toBeInTheDocument();
    expect(screen.queryByText('Refund Policy')).not.toBeInTheDocument();
  });
});