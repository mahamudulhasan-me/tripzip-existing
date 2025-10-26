import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import {
  SelectionIndicator,
  StatusBadge,
  WeatherIcon,
  CostBreakdown,
  CTAButton,
  RatingDisplay,
} from '../visualIndicators';

describe('Visual Indicators', () => {
  describe('SelectionIndicator', () => {
    it('renders when selected', () => {
      render(<SelectionIndicator isSelected={true} />);
      expect(screen.getByText('SELECTED')).toBeInTheDocument();
    });

    it('does not render when not selected', () => {
      render(<SelectionIndicator isSelected={false} />);
      expect(screen.queryByText('SELECTED')).not.toBeInTheDocument();
    });

    it('applies correct position classes', () => {
      const { container } = render(
        <SelectionIndicator isSelected={true} position="top-left" />
      );
      const indicator = container.firstChild;
      expect(indicator).toHaveClass('top-2', 'left-2');
    });
  });

  describe('StatusBadge', () => {
    it('renders with correct status text', () => {
      render(<StatusBadge status="confirmed" />);
      expect(screen.getByText('confirmed')).toBeInTheDocument();
    });

    it('applies correct styling for different statuses', () => {
      const { rerender } = render(<StatusBadge status="selected" />);
      expect(screen.getByText('selected')).toHaveClass('bg-green-100', 'text-green-800');

      rerender(<StatusBadge status="pending" />);
      expect(screen.getByText('pending')).toHaveClass('bg-yellow-100', 'text-yellow-800');

      rerender(<StatusBadge status="cancelled" />);
      expect(screen.getByText('cancelled')).toHaveClass('bg-red-100', 'text-red-800');
    });
  });

  describe('WeatherIcon', () => {
    it('renders sunny icon for sunny conditions', () => {
      const { container } = render(<WeatherIcon condition="sunny" />);
      expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('renders cloud icon for cloudy conditions', () => {
      const { container } = render(<WeatherIcon condition="cloudy" />);
      expect(container.querySelector('svg')).toBeInTheDocument();
    });

    it('applies correct size classes', () => {
      const { container } = render(<WeatherIcon condition="sunny" size="lg" />);
      const svg = container.querySelector('svg');
      expect(svg).toHaveClass('w-8', 'h-8');
    });
  });

  describe('CostBreakdown', () => {
    const mockCosts = {
      accommodation: 500,
      flights: 300,
      activities: 200,
    };

    it('renders all cost items', () => {
      render(<CostBreakdown costs={mockCosts} />);
      expect(screen.getByText('accommodation')).toBeInTheDocument();
      expect(screen.getByText('flights')).toBeInTheDocument();
      expect(screen.getByText('activities')).toBeInTheDocument();
    });

    it('displays total when showTotal is true', () => {
      render(<CostBreakdown costs={mockCosts} showTotal={true} />);
      expect(screen.getByText('Total')).toBeInTheDocument();
      expect(screen.getByText('$1,000')).toBeInTheDocument();
    });

    it('formats currency correctly', () => {
      render(<CostBreakdown costs={mockCosts} currency="EUR" />);
      expect(screen.getByText('€500')).toBeInTheDocument();
    });
  });

  describe('CTAButton', () => {
    const mockOnClick = jest.fn();

    beforeEach(() => {
      mockOnClick.mockClear();
    });

    it('renders with correct text', () => {
      render(<CTAButton onClick={mockOnClick}>Click Me</CTAButton>);
      expect(screen.getByText('Click Me')).toBeInTheDocument();
    });

    it('calls onClick when clicked', () => {
      render(<CTAButton onClick={mockOnClick}>Click Me</CTAButton>);
      fireEvent.click(screen.getByText('Click Me'));
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it('applies correct variant styles', () => {
      const { rerender } = render(
        <CTAButton onClick={mockOnClick} variant="primary">
          Primary
        </CTAButton>
      );
      expect(screen.getByRole('button')).toHaveClass('bg-primary-600');

      rerender(
        <CTAButton onClick={mockOnClick} variant="success">
          Success
        </CTAButton>
      );
      expect(screen.getByRole('button')).toHaveClass('bg-green-600');
    });

    it('shows loading state', () => {
      const { container } = render(
        <CTAButton onClick={mockOnClick} loading={true}>
          Loading
        </CTAButton>
      );
      expect(container.querySelector('.animate-spin')).toBeInTheDocument();
    });

    it('is disabled when disabled prop is true', () => {
      render(
        <CTAButton onClick={mockOnClick} disabled={true}>
          Disabled
        </CTAButton>
      );
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      fireEvent.click(button);
      expect(mockOnClick).not.toHaveBeenCalled();
    });

    it('renders with icon', () => {
      const icon = <span data-testid="test-icon">🎯</span>;
      render(
        <CTAButton onClick={mockOnClick} icon={icon}>
          With Icon
        </CTAButton>
      );
      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    });
  });

  describe('RatingDisplay', () => {
    it('renders correct number of stars', () => {
      const { container } = render(<RatingDisplay rating={4.5} />);
      const stars = container.querySelectorAll('svg');
      expect(stars).toHaveLength(5); // 4 full + 1 half + 0 empty = 5 total
    });

    it('displays rating number when showNumber is true', () => {
      render(<RatingDisplay rating={4.2} showNumber={true} />);
      expect(screen.getByText('4.2')).toBeInTheDocument();
    });

    it('does not display rating number when showNumber is false', () => {
      render(<RatingDisplay rating={4.2} showNumber={false} />);
      expect(screen.queryByText('4.2')).not.toBeInTheDocument();
    });

    it('applies correct size classes', () => {
      const { container } = render(<RatingDisplay rating={4} size="lg" />);
      const stars = container.querySelectorAll('svg');
      stars.forEach((star) => {
        expect(star).toHaveClass('w-5', 'h-5');
      });
    });

    it('handles edge cases correctly', () => {
      // Test 0 rating
      const { container: container0 } = render(<RatingDisplay rating={0} />);
      const emptyStars = container0.querySelectorAll('.text-secondary-300');
      expect(emptyStars).toHaveLength(5);

      // Test perfect rating
      const { container: container5 } = render(<RatingDisplay rating={5} />);
      const fullStars = container5.querySelectorAll('.text-yellow-400');
      expect(fullStars).toHaveLength(5);
    });
  });
});