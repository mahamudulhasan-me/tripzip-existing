import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import AttractionCard from '../AttractionCard';
import { AttractionData } from '../../../types/itinerary';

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

const mockAttraction: AttractionData = {
  id: 'attraction-1',
  name: 'Test Attraction',
  shortDescription: 'A wonderful test attraction',
  rating: 4.2,
  latitude: 40.7128,
  longitude: -74.0060,
  location: 'New York, NY',
  pictures: ['photo1.jpg', 'photo2.jpg'],
  bookingLink: 'https://example.com/visit',
  minimumDuration: '1 hour',
  price: 25,
  currency: 'USD',
  summary: 'This is a great attraction for testing',
  selected: false,
};

const mockOnSelect = jest.fn();

describe('AttractionCard', () => {
  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders attraction information correctly', () => {
    render(<AttractionCard attraction={mockAttraction} onSelect={mockOnSelect} />);

    expect(screen.getByRole('heading', { name: 'Test Attraction' })).toBeInTheDocument();
    expect(screen.getByText('A wonderful test attraction')).toBeInTheDocument();
    expect(screen.getByText('4.2')).toBeInTheDocument();
    expect(screen.getByText('New York, NY')).toBeInTheDocument();
    expect(screen.getByText('$25')).toBeInTheDocument();
    expect(screen.getByText('1 hour')).toBeInTheDocument();
  });

  it('calls onSelect when select button is clicked', () => {
    render(<AttractionCard attraction={mockAttraction} onSelect={mockOnSelect} />);

    const selectButton = screen.getByText('Select');
    fireEvent.click(selectButton);

    expect(mockOnSelect).toHaveBeenCalledWith('attraction-1');
  });

  it('opens booking link when visit button is clicked', () => {
    const mockOpen = jest.fn();
    window.open = mockOpen;

    render(<AttractionCard attraction={mockAttraction} onSelect={mockOnSelect} />);

    const visitButton = screen.getByText('Visit Attraction');
    fireEvent.click(visitButton);

    expect(mockOpen).toHaveBeenCalledWith(
      'https://example.com/visit',
      '_blank',
      'noopener,noreferrer'
    );
  });
});