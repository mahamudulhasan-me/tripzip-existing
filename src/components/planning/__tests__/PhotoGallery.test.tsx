import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import PhotoGallery from '../PhotoGallery';

describe('PhotoGallery', () => {
  const mockPhotos = [
    'https://example.com/photo1.jpg',
    'https://example.com/photo2.jpg',
    'https://example.com/photo3.jpg',
  ];

  it('renders without crashing with photos', () => {
    render(<PhotoGallery photos={mockPhotos} title="Test Gallery" />);
    
    expect(screen.getByText('Test Gallery')).toBeInTheDocument();
  });

  it('displays no photos message when photos array is empty', () => {
    render(<PhotoGallery photos={[]} title="Empty Gallery" />);
    
    expect(screen.getByText('No photos available')).toBeInTheDocument();
  });

  it('displays single photo correctly', () => {
    render(<PhotoGallery photos={[mockPhotos[0]]} title="Single Photo" />);
    
    const image = screen.getByAltText('Single Photo');
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('src', mockPhotos[0]);
  });

  it('displays multiple photos in grid layout', () => {
    render(<PhotoGallery photos={mockPhotos} title="Multiple Photos" />);
    
    // Should show main photo and thumbnails
    const mainPhoto = screen.getByAltText('Multiple Photos - Main photo');
    expect(mainPhoto).toBeInTheDocument();
    expect(mainPhoto).toHaveAttribute('src', mockPhotos[0]);
    
    const thumbnail1 = screen.getByAltText('Multiple Photos - Photo 2');
    expect(thumbnail1).toBeInTheDocument();
    expect(thumbnail1).toHaveAttribute('src', mockPhotos[1]);
  });

  it('opens modal when photo is clicked', () => {
    render(<PhotoGallery photos={mockPhotos} title="Modal Test" />);
    
    const mainPhoto = screen.getByAltText('Modal Test - Main photo');
    fireEvent.click(mainPhoto);
    
    // Modal should be open with the photo
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
  });

  it('closes modal when close button is clicked', () => {
    render(<PhotoGallery photos={mockPhotos} title="Close Test" />);
    
    // Open modal
    const mainPhoto = screen.getByAltText('Close Test - Main photo');
    fireEvent.click(mainPhoto);
    
    // Close modal
    const closeButton = screen.getByLabelText('Close photo gallery');
    fireEvent.click(closeButton);
    
    // Modal should be closed
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('navigates between photos in modal', () => {
    render(<PhotoGallery photos={mockPhotos} title="Navigation Test" />);
    
    // Open modal
    const mainPhoto = screen.getByAltText('Navigation Test - Main photo');
    fireEvent.click(mainPhoto);
    
    // Should start at photo 1
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    
    // Navigate to next photo
    const nextButton = screen.getByLabelText('Next photo');
    fireEvent.click(nextButton);
    
    // Should be at photo 2
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
    
    // Navigate to previous photo
    const prevButton = screen.getByLabelText('Previous photo');
    fireEvent.click(prevButton);
    
    // Should be back at photo 1
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
  });

  it('handles keyboard navigation in modal', () => {
    render(<PhotoGallery photos={mockPhotos} title="Keyboard Test" />);
    
    // Open modal
    const mainPhoto = screen.getByAltText('Keyboard Test - Main photo');
    fireEvent.click(mainPhoto);
    
    const modal = screen.getByRole('dialog');
    
    // Test right arrow key
    fireEvent.keyDown(modal, { key: 'ArrowRight' });
    expect(screen.getByText('2 / 3')).toBeInTheDocument();
    
    // Test left arrow key
    fireEvent.keyDown(modal, { key: 'ArrowLeft' });
    expect(screen.getByText('1 / 3')).toBeInTheDocument();
    
    // Test escape key
    fireEvent.keyDown(modal, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});