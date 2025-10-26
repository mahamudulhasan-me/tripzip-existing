/**
 * Standardized API response types for TripZip frontend.
 * 
 * These types match the backend response format defined in utils/response.py
 */

// Base paginated response type
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  skip: number;
  limit: number;
  has_more: boolean;
}

export interface StandardApiResponse<T = any> {
  status: 'true' | 'false';
  message: string;
  data: T;
  error_code?: string;
}

export interface ApiError {
  status: 'false';
  message: string;
  data: Record<string, any>;
  error_code?: string;
}

export interface ApiSuccess<T = any> {
  status: 'true';
  message: string;
  data: T;
}

// Specific error types for common scenarios
export interface ValidationError extends ApiError {
  error_code: 'validation_error';
  data: {
    errors: Record<string, string[]>;
  };
}

export interface InsufficientCreditsError extends ApiError {
  error_code: 'insufficient_credits';
  data: {
    required_credits?: number;
    current_credits?: number;
  };
}

export interface AuthenticationError extends ApiError {
  error_code: 'unauthorized';
}

export interface ForbiddenError extends ApiError {
  error_code: 'forbidden';
}

export interface NotFoundError extends ApiError {
  error_code: 'not_found';
}

// Type guards for response checking
export function isApiSuccess<T>(response: StandardApiResponse<T>): response is ApiSuccess<T> {
  return response.status === 'true';
}

export function isApiError(response: StandardApiResponse): response is ApiError {
  return response.status === 'false';
}

export function isValidationError(response: StandardApiResponse): response is ValidationError {
  return isApiError(response) && response.error_code === 'validation_error';
}

export function isInsufficientCreditsError(response: StandardApiResponse): response is InsufficientCreditsError {
  return isApiError(response) && response.error_code === 'insufficient_credits';
}

export function isAuthenticationError(response: StandardApiResponse): response is AuthenticationError {
  return isApiError(response) && response.error_code === 'unauthorized';
}

export function isForbiddenError(response: StandardApiResponse): response is ForbiddenError {
  return isApiError(response) && response.error_code === 'forbidden';
}

export function isNotFoundError(response: StandardApiResponse): response is NotFoundError {
  return isApiError(response) && response.error_code === 'not_found';
}

// Helper function to extract data from standardized response
export function extractApiData<T>(response: StandardApiResponse<T>): T {
  if (isApiSuccess(response)) {
    return response.data;
  }
  throw new ApiResponseError(response as ApiError);
}

// Custom error class for API responses
export class ApiResponseError extends Error {
  public readonly response: ApiError;
  public readonly errorCode?: string;

  constructor(response: ApiError) {
    super(response.message);
    this.name = 'ApiResponseError';
    this.response = response;
    this.errorCode = response.error_code;
  }

  // Helper methods for specific error types
  isValidationError(): this is ApiResponseError & { response: ValidationError } {
    return this.errorCode === 'validation_error';
  }

  isInsufficientCreditsError(): this is ApiResponseError & { response: InsufficientCreditsError } {
    return this.errorCode === 'insufficient_credits';
  }

  isAuthenticationError(): this is ApiResponseError & { response: AuthenticationError } {
    return this.errorCode === 'unauthorized';
  }

  isForbiddenError(): this is ApiResponseError & { response: ForbiddenError } {
    return this.errorCode === 'forbidden';
  }

  isNotFoundError(): this is ApiResponseError & { response: NotFoundError } {
    return this.errorCode === 'not_found';
  }
}
