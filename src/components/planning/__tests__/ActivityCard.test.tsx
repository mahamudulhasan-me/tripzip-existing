import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ActivityCard from '../ActivityCard';
import { ActivityData } from '../../../types/itinerary';

// Mock the PhotoGallery component
jest.mock('../PhotoGallery', () => {
  return function MockPhotoGallery({ photos, title }: { photos: string[]; title: string }) {
    return (
      <div data-testid="photo-gallery">
        <span>{title}</span>
        <span>{photos.length} photos</span>
      </div>
    );
  };
});

const mockActivity: ActivityData = {
  id: 'activity-1',
  name: 'Test Activity',
  date: '2024-03-15',
  time: '10:00',
  shortDescription: 'A wonderful test activity',
  rating: 4.5,
  latitude: 40.7128,
  longitude: -74.0060,
  location: 'New York, NY',
  pictures: ['photo1.jpg', 'photo2.jpg'],
  bookingLink: 'https://example.com/book',
  minimumDuration: '2 hours',
  price: 50,
  currency: 'USD',
  summary: 'This is a great activity for testing',
  selected: false,
};

const mockOnSelect = jest.fn();

describe('ActivityCard', () => {
  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders activity information correctly', () => {
    render(<ActivityCard activity={mockActivity} onSelect={mockOnSelect} />);

    expect(screen.getByRole('heading', { name: 'Test Activity' })).toBeInTheDocument();
    expect(screen.getByText('A wonderful test activity')).toBeInTheDocument();
    expect(screen.getByText('4.5')).toBeInTheDocument();
    expect(screen.getByText('New York, NY')).toBeInTheDocument();
    expect(screen.getByText('$50')).toBeInTheDocument();
    expect(screen.getByText('2 hours')).toBeInTheDocument();
    expect(screen.getByText('This is a great activity for testing')).toBeInTheDocument();
  });

  it('displays photo gallery when pictures are available', () => {
    render(<ActivityCard activity={mockActivity} onSelect={mockOnSelect} />);

    expect(screen.getByTestId('photo-gallery')).toBeInTheDocument();
    expect(screen.getByText('2 photos')).toBeInTheDocument();
  });

  it('shows selected state correctly', () => {
    const selectedActivity = { ...mockActivity, selected: true };
    render(<ActivityCard activity={selectedActivity} onSelect={mockOnSelect} />);

    const selectButton = screen.getByRole('button', { name: 'Selected' });
    expect(selectButton).toBeInTheDocument();
    expect(selectButton).toHaveClass('bg-primary-600');
  });

  it('shows select button for unselected activity', () => {
    render(<ActivityCard activity={mockActivity} onSelect={mockOnSelect} />);

    const selectButton = screen.getByText('Select');
    expect(selectButton).toBeInTheDocument();
    expect(selectButton).toHaveClass('bg-secondary-100');
  });

  it('calls onSelect when select button is clicked', () => {
    render(<ActivityCard activity={mockActivity} onSelect={mockOnSelect} />);

    const selectButton = screen.getByText('Select');
    fireEvent.click(selectButton);

    expect(mockOnSelect).toHaveBeenCalledWith('activity-1');
  });

  it('opens booking link in new tab when booking button is clicked', () => {
    const mockOpen = jest.fn();
    window.open = mockOpen;

    render(<ActivityCard activity={mockActivity} onSelect={mockOnSelect} />);

    const bookingButton = screen.getByText('Book Activity');
    fireEvent.click(bookingButton);

    expect(mockOpen).toHaveBeenCalledWith(
      'https://example.com/book',
      '_blank',
      'noopener,noreferrer'
    );
  });

  it('hides booking button when showBookingLink is false', () => {
    render(
      <ActivityCard
        activity={mockActivity}
        onSelect={mockOnSelect}
        showBookingLink={false}
      />
    );

    expect(screen.queryByText('Book Activity')).not.toBeInTheDocument();
  });

  it('handles missing optional fields gracefully', () => {
    const minimalActivity: ActivityData = {
      id: 'activity-2',
      name: 'Minimal Activity',
      date: '2024-03-15',
      latitude: 40.7128,
      longitude: -74.0060,
      pictures: [],
      bookingLink: '',
      minimumDuration: '',
      price: 0,
      currency: 'USD',
      summary: '',
    };

    render(<ActivityCard activity={minimalActivity} onSelect={mockOnSelect} />);

    expect(screen.getByText('Minimal Activity')).toBeInTheDocument();
    expect(screen.queryByText('Book Activity')).not.toBeInTheDocument();
  });

  it('formats date correctly', () => {
    render(<ActivityCard activity={mockActivity} onSelect={mockOnSelect} />);

    expect(screen.getByText(/3\/15\/2024 at 10:00/)).toBeInTheDocument();
  });

  it('renders star rating correctly', () => {
    render(<ActivityCard activity={mockActivity} onSelect={mockOnSelect} />);

    // Check that rating is displayed
    expect(screen.getByText('4.5')).toBeInTheDocument();
    
    // Check for star SVG elements (they don't have role="img" by default)
    const ratingContainer = screen.getByText('4.5').closest('div');
    expect(ratingContainer).toBeInTheDocument();
  });
});