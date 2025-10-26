import { VALIDATION, TRAVEL_CONSTANTS } from './constants';

// Email validation
export const validateEmail = (email: string): string | null => {
  if (!email) return 'Email is required';
  if (!VALIDATION.EMAIL_REGEX.test(email)) return 'Please enter a valid email address';
  return null;
};

// Password validation
export const validatePassword = (password: string): string | null => {
  if (!password) return 'Password is required';
  if (password.length < VALIDATION.PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${VALIDATION.PASSWORD_MIN_LENGTH} characters long`;
  }
  return null;
};

// Name validation
export const validateName = (name: string): string | null => {
  if (!name) return 'Name is required';
  if (name.length < VALIDATION.NAME_MIN_LENGTH) {
    return `Name must be at least ${VALIDATION.NAME_MIN_LENGTH} characters long`;
  }
  if (name.length > VALIDATION.NAME_MAX_LENGTH) {
    return `Name must be no more than ${VALIDATION.NAME_MAX_LENGTH} characters long`;
  }
  return null;
};

// Required field validation
export const validateRequired = (value: any, fieldName: string): string | null => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  if (Array.isArray(value) && value.length === 0) {
    return `${fieldName} is required`;
  }
  return null;
};

// Budget validation
export const validateBudget = (budget: number): string | null => {
  if (!budget || budget <= 0) return 'Budget is required';
  if (budget < TRAVEL_CONSTANTS.MIN_BUDGET) {
    return `Budget must be at least $${TRAVEL_CONSTANTS.MIN_BUDGET}`;
  }
  if (budget > TRAVEL_CONSTANTS.MAX_BUDGET) {
    return `Budget cannot exceed $${TRAVEL_CONSTANTS.MAX_BUDGET}`;
  }
  return null;
};

// Traveler count validation
export const validateTravelerCount = (count: number): string | null => {
  if (!count || count <= 0) return 'Number of travelers is required';
  if (count < TRAVEL_CONSTANTS.MIN_TRAVELERS) {
    return `Must have at least ${TRAVEL_CONSTANTS.MIN_TRAVELERS} traveler`;
  }
  if (count > TRAVEL_CONSTANTS.MAX_TRAVELERS) {
    return `Cannot exceed ${TRAVEL_CONSTANTS.MAX_TRAVELERS} travelers`;
  }
  return null;
};

// Date validation
export const validateDate = (date: string, fieldName: string): string | null => {
  if (!date) return `${fieldName} is required`;

  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return `${fieldName} cannot be in the past`;
  }

  return null;
};

// Date range validation
export const validateDateRange = (startDate: string, endDate: string): string | null => {
  if (!startDate || !endDate) return null; // Individual date validation will handle required fields

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (end <= start) {
    return 'End date must be after start date';
  }

  const diffInDays = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  if (diffInDays > TRAVEL_CONSTANTS.MAX_TRIP_DAYS) {
    return `Trip duration cannot exceed ${TRAVEL_CONSTANTS.MAX_TRIP_DAYS} days`;
  }

  return null;
};

// Destinations validation - uses country/city selection approach
export const validateDestinations = (destinationCountry?: string): string | null => {
  if (!destinationCountry) {
    return 'Destination country is required';
  }
  return null;
};

// Form validation helper
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export const validateForm = (
  data: Record<string, any>,
  rules: Record<string, (value: any) => string | null>
): ValidationResult => {
  const errors: Record<string, string> = {};

  Object.keys(rules).forEach(field => {
    const error = rules[field](data[field]);
    if (error) {
      errors[field] = error;
    }
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

// Travel plan validation
export const validateTravelPlan = (data: any): ValidationResult => {
  const rules = {
    title: (value: string) => validateRequired(value, 'Plan title'),
    origin: (value: string) => validateRequired(value, 'Origin'),
    destinationCountry: (value: string) => validateRequired(value, 'Destination country'),
    startDate: (value: string) => validateDate(value, 'Start date'),
    endDate: (value: string) => validateDate(value, 'End date'),
    travelerCount: (value: number) => validateTravelerCount(value),
    budgetCategory: (value: string) => validateRequired(value, 'Budget category'),
    budgetCurrency: (value: string) => validateRequired(value, 'Currency'),
    nationality: (value: string) => validateRequired(value, 'Nationality'),
  };

  const result = validateForm(data, rules);

  // Additional date range validation
  if (data.startDate && data.endDate) {
    const dateRangeError = validateDateRange(data.startDate, data.endDate);
    if (dateRangeError) {
      result.errors.dateRange = dateRangeError;
      result.isValid = false;
    }
  }

  return result;
};
