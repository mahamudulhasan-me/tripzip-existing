// Enhanced TypeScript interfaces for itinerary data structures
// Based on the enhanced-itinerary-view specification

// Base interface for components with selection state
export interface SelectableComponent {
  id: string;
  selected?: boolean;
}

// Layover details for multi-stop flights
export interface LayoverDetail {
  airport: string;
  duration: string;
  city?: string;
}

// Enhanced flight data interface
export interface FlightData extends SelectableComponent {
  flightNumber: string;
  origin: string;
  destination: string;
  departureDate: string;
  arrivalDate: string;
  departureTime?: string;
  arrivalTime?: string;
  airline: string;
  price: number;
  currency: string;
  duration: string;
  stops: number;
  layoverDetails?: LayoverDetail[];
  cabinClass?: string;
  bookingLink: string;
  summary: string;
}

// Enhanced accommodation data interface
export interface AccommodationData extends SelectableComponent {
  name: string;
  checkInDate: string;
  checkOutDate: string;
  location: string;
  address?: string;
  category: string;
  rating?: number;
  ratePerNight: number;
  totalPrice: number;
  currency: string;
  photos: string[];
  amenities: string;
  latitude: number;
  longitude: number;
  bookingLink: string;
  roomDescription: string;
  roomBedType?: string;
  roomBeds: number;
  notes: string[];
  refundPolicy?: string;
}

// Enhanced activity data interface
export interface ActivityData extends SelectableComponent {
  name: string;
  date: string;
  time?: string;
  shortDescription?: string;
  description?: string;
  rating?: number;
  latitude: number;
  longitude: number;
  location?: string;
  pictures: string[];
  bookingLink: string;
  minimumDuration: string;
  duration?: string;
  price: number;
  currency: string;
  summary: string;
}

// Enhanced attraction data interface
export interface AttractionData extends SelectableComponent {
  name: string;
  date?: string;
  time?: string;
  shortDescription?: string;
  description?: string;
  rating?: number;
  latitude: number;
  longitude: number;
  location?: string;
  pictures: string[];
  bookingLink: string;
  minimumDuration?: string;
  duration?: string;
  price?: number;
  currency?: string;
  summary: string;
}

// Weather forecast data
export interface WeatherForecast {
  date: string;
  temperatureHigh: number;
  temperatureLow: number;
  condition: string;
  description: string;
  humidity?: number;
  windSpeed?: number;
  precipitationChance?: number;
  icon?: string;
}

// Transportation recommendation data
export interface TransportationRecommendation {
  type: string;
  description: string;
  estimatedCost?: number;
  currency?: string;
  duration?: string;
  bookingLink?: string;
}

// Daily itinerary data
export interface DayData {
  dayNumber: number;
  date: string;
  location: string;
  dayDescription?: string;
  weatherForecast?: WeatherForecast | string;
  attractions: AttractionData[];
  activities: ActivityData[];
  flights: FlightData[];
  accommodations: AccommodationData[];
  transportationRecommendations: TransportationRecommendation[];
  tips: string[];
}

// Cost breakdown information
export interface CostBreakdown {
  flights?: number;
  accommodations?: number;
  activities?: number;
  attractions?: number;
  transportation?: number;
  other?: number;
  total: number;
  currency: string;
}

// Trip highlights for overview
export interface TripHighlight {
  title: string;
  description: string;
  icon?: string;
  value?: string | number;
}

// Budget range interface for min/max values
export interface BudgetRange {
  min: number;
  max: number;
  estimated: number;
}

// Budget summary interfaces
export interface BudgetSummary {
  estimatedTotalCost: string;
  totalBudgetRange: BudgetRange;
  costBreakdown: { [key: string]: BudgetRange };
  budgetSavingTips: string[];
  spendingTips: string[];
}

// Visa requirement interfaces
export interface VisaRequirement {
  visaRequired: boolean;
  summary: string;
  applicationProcessOverview?: string;
  requiredDocumentsOverview?: string[];
  estimatedProcessingTime?: string;
  officialLink?: string;
  importantNotes?: string[];
}

export interface VisaRequirements {
  [country: string]: VisaRequirement;
}

// Enhanced itinerary data interface
export interface EnhancedItineraryData {
  // Basic trip information
  title: string;
  description: string;
  totalCost: number;
  currency: string;
  photos: string[];
  
  // Trip details
  origin: string;
  destinations: string[];
  startDate: string;
  endDate: string;
  durationDays: number;
  travelerCount: number;
  
  // Daily schedule
  days: DayData[];
  
  // Component collections (for tab views)
  flights: FlightData[];
  accommodations: AccommodationData[];
  activities: ActivityData[];
  attractions: AttractionData[];
  
  // Additional information
  costBreakdown?: CostBreakdown;
  highlights?: TripHighlight[];
  notes?: string[];
  budgetSummary?: BudgetSummary;
  visaRequirements?: VisaRequirements;
  
  // Legacy support for existing data structure
  [key: string]: any;
}

// Props interface for the enhanced ItineraryView component
export interface EnhancedItineraryViewProps {
  itinerary: EnhancedItineraryData;
  planId: string;
}

// Component selection props interface
export interface ComponentSelectionProps {
  components: SelectableComponent[];
  type: 'flights' | 'accommodations' | 'activities' | 'attractions';
  planId: string;
  onSelect: (componentId: string) => void;
}

// Tab navigation types
export type ItineraryTab = 'overview' | 'day-detail' | 'flights' | 'accommodations' | 'activities' | 'attractions';

// Tab configuration interface
export interface TabConfig {
  id: ItineraryTab;
  label: string;
  icon: string;
  count?: number;
}

// Photo gallery interfaces
export interface PhotoGalleryProps {
  photos: string[];
  title?: string;
  className?: string;
}

export interface PhotoModalProps {
  photos: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

// Trip summary interfaces
export interface TripSummaryProps {
  itinerary: EnhancedItineraryData;
}

// Destination timeline interfaces
export interface DestinationTimelineProps {
  destinations: string[];
  startDate: string;
  endDate: string;
  durationDays: number;
}

// Day detail interfaces
export interface DayDetailProps {
  day: DayData;
  dayNumber: number;
  onActivitySelect?: (activityId: string) => void;
  onAttractionSelect?: (attractionId: string) => void;
}

export interface DayHeaderProps {
  day: DayData;
  dayNumber: number;
}

export interface WeatherCardProps {
  weather: WeatherForecast | string;
  date: string;
  location: string;
}

// Enhanced component card interfaces
export interface FlightCardProps {
  flight: FlightData;
  onSelect: (flightId: string) => void;
  showBookingLink?: boolean;
}

export interface AccommodationCardProps {
  accommodation: AccommodationData;
  onSelect: (accommodationId: string) => void;
  showBookingLink?: boolean;
}

export interface ActivityCardProps {
  activity: ActivityData;
  onSelect?: (activityId: string) => void;
  showBookingLink?: boolean;
}

export interface AttractionCardProps {
  attraction: AttractionData;
  onSelect?: (attractionId: string) => void;
  showBookingLink?: boolean;
}

// Utility type for component types
export type ComponentType = 'flights' | 'accommodations' | 'activities' | 'attractions';

// Utility type for all component data
export type ComponentData = FlightData | AccommodationData | ActivityData | AttractionData;

// Loading and error state interfaces
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

export interface ComponentLoadingState extends LoadingState {
  componentType: ComponentType;
}