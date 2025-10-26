import { render, screen, fireEvent } from '@testing-library/react';
import FlightsTab from '../FlightsTab';
import { FlightData } from '../../../types/itinerary';

const mockFlights: FlightData[] = [
  {
    id: 'flight-1',
    flightNumber: 'AA123',
    origin: 'NYC',
    destination: 'LAX',
    departureDate: '2024-03-15T08:00:00Z',
    arrivalDate: '2024-03-15T11:30:00Z',
    airline: 'American Airlines',
    price: 299,
    currency: 'USD',
    duration: '5h 30m',
    stops: 0,
    cabinClass: 'Economy',
    bookingLink: 'https://example.com/book',
    summary: 'Direct flight',
    selected: false,
  },
  {
    id: 'flight-2',
    flightNumber: 'UA456',
    origin: 'NYC',
    destination: 'LAX',
    departureDate: '2024-03-15T10:00:00Z',
    arrivalDate: '2024-03-15T15:00:00Z',
    airline: 'United Airlines',
    price: 249,
    currency: 'USD',
    duration: '7h 0m',
    stops: 1,
    cabinClass: 'Economy',
    bookingLink: 'https://example.com/book2',
    summary: 'One stop flight',
    selected: true,
  },
];

describe('FlightsTab', () => {
  const mockOnSelect = jest.fn();

  beforeEach(() => {
    mockOnSelect.mockClear();
  });

  it('renders flight options correctly', () => {
    render(<FlightsTab flights={mockFlights} onSelect={mockOnSelect} />);

    expect(screen.getByText('Flight Options')).toBeInTheDocument();
    expect(screen.getByText('2 available')).toBeInTheDocument();
    expect(screen.getByText('American Airlines')).toBeInTheDocument();
    expect(screen.getByText('United Airlines')).toBeInTheDocument();
  });

  it('separates selected and available flights', () => {
    render(<FlightsTab flights={mockFlights} onSelect={mockOnSelect} />);

    expect(screen.getByText('Selected Flights (1)')).toBeInTheDocument();
    expect(screen.getByText('Available Flights (1)')).toBeInTheDocument();
  });

  it('filters flights by direct/stops', () => {
    render(<FlightsTab flights={mockFlights} onSelect={mockOnSelect} />);

    const filterSelect = screen.getByDisplayValue('All flights');
    fireEvent.change(filterSelect, { target: { value: 'direct' } });

    // Should only show direct flights (flight-1)
    expect(screen.getByText('1 available')).toBeInTheDocument();
  });

  it('sorts flights by price', () => {
    render(<FlightsTab flights={mockFlights} onSelect={mockOnSelect} />);

    const sortSelect = screen.getByDisplayValue('Price');
    fireEvent.change(sortSelect, { target: { value: 'price' } });

    // Flights should be sorted by price (cheapest first)
    const flightCards = screen.getAllByText(/Airlines/);
    expect(flightCards[0]).toHaveTextContent('United Airlines'); // $249
    expect(flightCards[1]).toHaveTextContent('American Airlines'); // $299
  });

  it('shows empty state when no flights available', () => {
    render(<FlightsTab flights={[]} onSelect={mockOnSelect} />);

    expect(screen.getByText('No flights available')).toBeInTheDocument();
    expect(screen.getByText('Flight options will appear here once available.')).toBeInTheDocument();
  });

  it('shows no flights match filters message', () => {
    // Create flights where none match a specific filter
    const directFlights: FlightData[] = [
      {
        ...mockFlights[0],
        stops: 0,
        selected: false,
      },
    ];

    render(<FlightsTab flights={directFlights} onSelect={mockOnSelect} />);

    const filterSelect = screen.getByDisplayValue('All flights');
    // Filter to show only flights with stops (should show none since we only have direct flights)
    fireEvent.change(filterSelect, { target: { value: 'stops' } });

    expect(screen.getByText('No flights match the current filters.')).toBeInTheDocument();
    expect(screen.getByText('Clear filters')).toBeInTheDocument();
  });

  it('clears filters when clear filters button is clicked', () => {
    // Create flights where none match a specific filter
    const directFlights: FlightData[] = [
      {
        ...mockFlights[0],
        stops: 0,
        selected: false,
      },
    ];

    render(<FlightsTab flights={directFlights} onSelect={mockOnSelect} />);

    const filterSelect = screen.getByDisplayValue('All flights');
    // Filter to show only flights with stops (should show none)
    fireEvent.change(filterSelect, { target: { value: 'stops' } });

    const clearButton = screen.getByText('Clear filters');
    fireEvent.click(clearButton);

    expect(screen.getByDisplayValue('All flights')).toBeInTheDocument();
    expect(screen.getByText('1 available')).toBeInTheDocument();
  });
});
