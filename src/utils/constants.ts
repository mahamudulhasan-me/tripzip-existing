// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8000',
  WS_URL: process.env.REACT_APP_WS_URL || 'ws://localhost:8000',
  TIMEOUT: 30000,
};

// Travel Planning Constants
export const TRAVEL_CONSTANTS = {
  MIN_BUDGET: 100,
  MAX_BUDGET: 100000,
  MIN_TRAVELERS: 1,
  MAX_TRAVELERS: 20,
  MIN_TRIP_DAYS: 1,
  MAX_TRIP_DAYS: 365,
  CREDITS_PER_PLAN: 10,
};

// Form Validation
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
};

// Travel Options
export const TRAVEL_OPTIONS = {
  TRAVELER_TYPES: [
    { value: 'solo', label: 'Solo Traveler' },
    { value: 'couple', label: 'Couple' },
    { value: 'family', label: 'Family' },
    { value: 'friends', label: 'Friends' },
    { value: 'business', label: 'Business' },
  ],

  TRAVEL_STYLES: [
    { value: 'adventure', label: 'Adventure' },
    { value: 'relaxation', label: 'Relaxation' },
    { value: 'culture', label: 'Culture & History' },
    { value: 'food', label: 'Food & Culinary' },
    { value: 'nature', label: 'Nature & Wildlife' },
    { value: 'nightlife', label: 'Nightlife' },
    { value: 'shopping', label: 'Shopping' },
    { value: 'photography', label: 'Photography' },
  ],

  ACCOMMODATION_TYPES: [
    { value: 'hotel', label: 'Hotel' },
    { value: 'hostel', label: 'Hostel' },
    { value: 'airbnb', label: 'Airbnb/Vacation Rental' },
    { value: 'resort', label: 'Resort' },
    { value: 'camping', label: 'Camping' },
    { value: 'guesthouse', label: 'Guesthouse' },
  ],

  TRANSPORTATION_MODES: [
    { value: 'flight', label: 'Flight' },
    { value: 'car', label: 'Car/Rental' },
    { value: 'train', label: 'Train' },
    { value: 'bus', label: 'Bus' },
    { value: 'boat', label: 'Boat/Ferry' },
    { value: 'walking', label: 'Walking' },
  ],

  ACTIVITY_PREFERENCES: [
    { value: 'hiking', label: 'Hiking & Trekking' },
    { value: 'sightseeing', label: 'Sightseeing' },
    { value: 'museums', label: 'Museums & Galleries' },
    { value: 'beaches', label: 'Beaches' },
    { value: 'sports', label: 'Sports & Recreation' },
    { value: 'wellness', label: 'Wellness & Spa' },
    { value: 'festivals', label: 'Festivals & Events' },
    { value: 'tours', label: 'Guided Tours' },
  ],

  DIETARY_RESTRICTIONS: [
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'gluten-free', label: 'Gluten-Free' },
    { value: 'halal', label: 'Halal' },
    { value: 'kosher', label: 'Kosher' },
    { value: 'dairy-free', label: 'Dairy-Free' },
    { value: 'nut-free', label: 'Nut-Free' },
  ],

  ACCESSIBILITY_NEEDS: [
    { value: 'wheelchair', label: 'Wheelchair Accessible' },
    { value: 'hearing', label: 'Hearing Impaired' },
    { value: 'visual', label: 'Visually Impaired' },
    { value: 'mobility', label: 'Limited Mobility' },
    { value: 'cognitive', label: 'Cognitive Assistance' },
  ],
};

// Budget Categories
export const BUDGET_CATEGORIES = [
  { value: 'super_economy', label: 'Super Economy', description: 'Budget-friendly options' },
  { value: 'economy', label: 'Economy', description: 'Good value for money' },
  { value: 'luxury', label: 'Luxury', description: 'Premium experiences' },
];

// Currency Options
export const CURRENCIES = [
  { value: 'USD', label: 'US Dollar ($)', symbol: '$' },
  // { value: 'EUR', label: 'Euro (€)', symbol: '€' },
  // { value: 'GBP', label: 'British Pound (£)', symbol: '£' },
  // { value: 'JPY', label: 'Japanese Yen (¥)', symbol: '¥' },
  // { value: 'CAD', label: 'Canadian Dollar (C$)', symbol: 'C$' },
  // { value: 'AUD', label: 'Australian Dollar (A$)', symbol: 'A$' },
  // { value: 'CHF', label: 'Swiss Franc (CHF)', symbol: 'CHF' },
  // { value: 'CNY', label: 'Chinese Yuan (¥)', symbol: '¥' },
  // { value: 'INR', label: 'Indian Rupee (₹)', symbol: '₹' },
];

// Plan Status
export const PLAN_STATUS = {
  DRAFT: 'draft',
  PROCESSING: 'processing',
  COMPLETED: 'completed',
  FAILED: 'failed',
} as const;

// Plan Status Colors
export const STATUS_COLORS = {
  [PLAN_STATUS.DRAFT]: 'bg-secondary-100 text-secondary-800',
  [PLAN_STATUS.PROCESSING]: 'bg-blue-100 text-blue-800',
  [PLAN_STATUS.COMPLETED]: 'bg-green-100 text-green-800',
  [PLAN_STATUS.FAILED]: 'bg-red-100 text-red-800',
};

// Credit Packages
export const CREDIT_PACKAGES = [
  { credits: 50, price: 9.99, popular: false },
  { credits: 100, price: 19.99, popular: true },
  { credits: 250, price: 39.99, popular: false },
  { credits: 500, price: 69.99, popular: false },
];
