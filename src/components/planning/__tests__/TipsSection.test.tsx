import React from 'react';
import { render, screen } from '@testing-library/react';
import TipsSection from '../TipsSection';

describe('TipsSection', () => {
  const defaultProps = {
    location: 'Paris, France',
    tips: [
      'Bring comfortable walking shoes for exploring the city',
      'Try the local pastries at a traditional boulangerie',
      'Use the metro system for efficient transportation',
      'Be careful of pickpockets in tourist areas',
      'Dress appropriately for the weather',
    ],
  };

  it('renders without crashing', () => {
    render(<TipsSection {...defaultProps} />);
    expect(screen.getByText('Travel Tips for Paris, France')).toBeInTheDocument();
  });

  it('displays all tips correctly', () => {
    render(<TipsSection {...defaultProps} />);
    
    defaultProps.tips.forEach(tip => {
      expect(screen.getByText(tip)).toBeInTheDocument();
    });
  });

  it('displays location in the header', () => {
    render(<TipsSection {...defaultProps} />);
    expect(screen.getByText('Travel Tips for Paris, France')).toBeInTheDocument();
  });

  it('displays helpful disclaimer text', () => {
    render(<TipsSection {...defaultProps} />);
    expect(screen.getByText(/These tips are curated specifically for your visit to Paris, France/)).toBeInTheDocument();
    expect(screen.getByText(/Always check local conditions and regulations before your trip/)).toBeInTheDocument();
  });

  it('does not render when tips array is empty', () => {
    render(<TipsSection location="Paris, France" tips={[]} />);
    expect(screen.queryByText('Travel Tips for Paris, France')).not.toBeInTheDocument();
  });

  it('does not render when tips is undefined', () => {
    render(<TipsSection location="Paris, France" tips={undefined as any} />);
    expect(screen.queryByText('Travel Tips for Paris, France')).not.toBeInTheDocument();
  });

  it('renders with single tip', () => {
    const singleTip = ['Bring comfortable walking shoes'];
    render(<TipsSection location="Rome, Italy" tips={singleTip} />);
    
    expect(screen.getByText('Travel Tips for Rome, Italy')).toBeInTheDocument();
    expect(screen.getByText('Bring comfortable walking shoes')).toBeInTheDocument();
  });

  it('handles different types of tips with appropriate context', () => {
    const diverseTips = [
      'Use public transportation to save money',
      'Try the local food at street markets',
      'Wear layers due to changing weather',
      'Be aware of tourist scams in busy areas',
      'Visit attractions early in the morning',
    ];

    render(<TipsSection location="Barcelona, Spain" tips={diverseTips} />);
    
    diverseTips.forEach(tip => {
      expect(screen.getByText(tip)).toBeInTheDocument();
    });
  });

  it('displays correct number of tip items', () => {
    render(<TipsSection {...defaultProps} />);
    
    // Should have 5 tip containers (one for each tip)
    const tipContainers = screen.getAllByText(/Bring|Try|Use|Be|Dress/);
    expect(tipContainers).toHaveLength(5);
  });

  it('renders with different location names', () => {
    const { rerender } = render(<TipsSection location="Tokyo, Japan" tips={['Tip 1']} />);
    expect(screen.getByText('Travel Tips for Tokyo, Japan')).toBeInTheDocument();
    
    rerender(<TipsSection location="New York City, USA" tips={['Tip 1']} />);
    expect(screen.getByText('Travel Tips for New York City, USA')).toBeInTheDocument();
  });
});