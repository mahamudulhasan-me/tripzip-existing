/**
 * Enhanced API client with standardized response handling.
 * 
 * This client automatically handles the standardized response format
 * and provides better error handling and type safety.
 */

import axios, { AxiosInstance, AxiosResponse } from 'axios';
import { User } from '../store/authSlice';
import { TravelPlan, UserInputs } from '../store/plansSlice';
import { toCamel, toSnake, ensureDateTime } from '../utils/dataTransforms';
import { 
  StandardApiResponse, 
  ApiResponseError, 
  extractApiData, 
  PaginatedResponse,
  // isApiSuccess,
  isApiError 
} from '../types/api';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor to add auth token and transform data
    this.api.interceptors.request.use(
      config => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // Transform request data to snake_case
        if (config.data) {
          config.data = toSnake(config.data);
          config.data = ensureDateTime(config.data);
        }

        return config;
      },
      error => Promise.reject(error)
    );

    // Response interceptor to handle standardized responses and auth errors
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        // Transform response data to camelCase
        if (response.data) {
          response.data = toCamel(response.data);
        }

        // Handle standardized response format
        const data = response.data as StandardApiResponse;
        
        // If it's a standardized error response, throw an error
        if (isApiError(data)) {
          throw new ApiResponseError(data);
        }

        // For success responses, we can either return the whole response or just the data
        // We'll return the whole response to maintain compatibility
        return response;
      },
      error => {
        // Handle HTTP errors (non-2xx status codes)
        if (error.response) {
          const status = error.response.status;
          const data = error.response.data;

          // Handle auth errors
          if (status === 401 || status === 403) {
            localStorage.removeItem('token');

            const currentPath = window.location.pathname;
            const publicPaths = ['/login', '/register', '/forgot-password', '/reset-password', '/'];

            if (!publicPaths.includes(currentPath) && !currentPath.startsWith('/shared/')) {
              window.location.href = '/login';
            }
          }

          // If the error response is in standardized format, use it
          if (data && typeof data === 'object' && 'status' in data && data.status === 'error') {
            throw new ApiResponseError(toCamel(data));
          }

          // Otherwise, create a standardized error
          throw new ApiResponseError({
            status: 'false',
            message: data?.message || data?.detail || error.message || 'An error occurred',
            data: data || {},
            error_code: data?.error_code || 'http_error'
          });
        }

        // Network or other errors
        throw new ApiResponseError({
          status: 'false',
          message: error.message || 'Network error occurred',
          data: {},
          error_code: 'network_error'
        });
      }
    );
  }

  // Helper method to extract data from standardized responses
  private extractData<T>(response: AxiosResponse<StandardApiResponse<T>>): T {
    return extractApiData(response.data);
  }

  // Authentication endpoints
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const response = await this.api.post<StandardApiResponse<{ user: User; accessToken: string }>>('/v1/auth/login', { email, password });
    const data = this.extractData(response);
    return { user: data.user, token: data.accessToken };
  }

  async register(
    email: string,
    password: string,
    displayName: string
  ): Promise<{ user: User; token: string }> {
    const response = await this.api.post<StandardApiResponse<{ user: User; accessToken: string }>>('/v1/auth/register', {
      email,
      password,
      display_name: displayName,
    });
    const data = this.extractData(response);
    return { user: data.user, token: data.accessToken };
  }

  async googleAuth(credential: string): Promise<{ user: User; token: string }> {
    const response = await this.api.post<StandardApiResponse<{ user: User; accessToken: string }>>('/v1/auth/google', { 
      credential: credential,
      redirect_uri: window.location.origin 
    });
    const data = this.extractData(response);
    return { user: data.user, token: data.accessToken };
  }

  async appleAuth(token: string): Promise<{ user: User; token: string }> {
    const response = await this.api.post<StandardApiResponse<{ user: User; accessToken: string }>>('/v1/auth/apple', { token });
    const data = this.extractData(response);
    return { user: data.user, token: data.accessToken };
  }

  async refreshToken(): Promise<{ token: string }> {
    const response = await this.api.post<StandardApiResponse<{ token: string }>>('/v1/auth/refresh');
    return this.extractData(response);
  }

  async logout(): Promise<void> {
    await this.api.delete('/v1/auth/logout');
  }

  async requestPasswordReset(email: string): Promise<void> {
    await this.api.post('/v1/auth/forgot-password', { email });
  }

  async resetPassword(token: string, password: string): Promise<void> {
    await this.api.post('/v1/auth/reset-password', { token, password });
  }

  // User endpoints
  async getProfile(): Promise<User> {
    const response = await this.api.get<StandardApiResponse<User>>('/v1/users/profile');
    return this.extractData(response);
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    const response = await this.api.put<StandardApiResponse<User>>('/v1/users/profile', data);
    return this.extractData(response);
  }

  async getCredits(): Promise<{ credits: number }> {
    const response = await this.api.get<StandardApiResponse<{ credits: number }>>('/v1/users/credits');
    return this.extractData(response);
  }

  async purchaseCredits(amount: number, paymentMethodId: string): Promise<{ credits: number }> {
    const response = await this.api.post<StandardApiResponse<{ credits: number }>>('/v1/users/credits/purchase', {
      amount,
      payment_method_id: paymentMethodId,
    });
    return this.extractData(response);
  }

  // Travel plans endpoints
  async getPlans(
    skip: number = 0,
    limit: number = 100,
    status?: string
  ): Promise<PaginatedResponse<TravelPlan>> {
    const params = new URLSearchParams({
      skip: skip.toString(),
      limit: limit.toString(),
      ...(status && { status })
    });
    
    const response = await this.api.get<StandardApiResponse<PaginatedResponse<TravelPlan>>>(
      `/v1/plans/?${params.toString()}`
    );
    
    return this.extractData(response);
  }

  async getPlan(planId: string): Promise<TravelPlan> {
    const response = await this.api.get<StandardApiResponse<TravelPlan>>(`/v1/plans/${planId}`);
    return this.extractData(response);
  }

  private serializeUserInputs(userInputs: UserInputs): any {
    // Helper function to clean up LocationDetails objects
    const cleanLocationDetails = (location: any) => {
      if (!location) return null;
      const cleaned: any = {};
      if (location.latitude !== undefined) cleaned.latitude = location.latitude;
      if (location.longitude !== undefined) cleaned.longitude = location.longitude;
      if (location.place_id !== undefined) cleaned.place_id = location.place_id;
      if (location.name !== undefined) cleaned.name = location.name;
      return Object.keys(cleaned).length > 0 ? cleaned : null;
    };

    // Serialize the main UserInputs object
    const serialized: any = {
      origin: userInputs.origin,
      start_date: userInputs.startDate,
      end_date: userInputs.endDate,
      budget_category: userInputs.budgetCategory,
      budget_currency: userInputs.budgetCurrency,
      traveler_count: userInputs.travelerCount,
      destination_country: userInputs.destinationCountry,
      nationality: userInputs.nationality,
    };

    // Handle optional fields
    if (userInputs.originLocation) {
      serialized.origin_location = cleanLocationDetails(userInputs.originLocation);
    }

    if (userInputs.selectedCities && userInputs.selectedCities.length > 0) {
      serialized.selected_cities = userInputs.selectedCities;
    }

    if (userInputs.selectedCitiesDetails) {
      const cleanedCitiesDetails: any = {};
      Object.entries(userInputs.selectedCitiesDetails).forEach(([city, details]) => {
        const cleaned = cleanLocationDetails(details);
        if (cleaned) {
          cleanedCitiesDetails[city] = cleaned;
        }
      });
      if (Object.keys(cleanedCitiesDetails).length > 0) {
        serialized.selected_cities_details = cleanedCitiesDetails;
      }
    }

    // Handle optional advanced preferences
    if (userInputs.travelerTypes?.length) serialized.traveler_types = userInputs.travelerTypes;
    if (userInputs.travelStyle?.length) serialized.travel_style = userInputs.travelStyle;
    if (userInputs.accommodationType?.length) serialized.accommodation_types = userInputs.accommodationType;
    if (userInputs.transportationModes?.length) serialized.transportation_modes = userInputs.transportationModes;
    if (userInputs.activityPreferences?.length) serialized.activity_preferences = userInputs.activityPreferences;
    if (userInputs.dietaryRestrictions?.length) serialized.dietary_restrictions = userInputs.dietaryRestrictions;
    if (userInputs.accessibilityNeeds?.length) serialized.accessibility_needs = userInputs.accessibilityNeeds;
    if (userInputs.mustHave?.length) serialized.must_have = userInputs.mustHave;
    if (userInputs.mustAvoid?.length) serialized.must_avoid = userInputs.mustAvoid;

    return serialized;
  }

  async createPlan(title: string, userInputs: UserInputs): Promise<TravelPlan> {    
    const serializedUserInputs = this.serializeUserInputs(userInputs);    
    const response = await this.api.post<StandardApiResponse<TravelPlan>>('/v1/plans/', { title, user_inputs: serializedUserInputs });
    return this.extractData(response);
  }

  async updatePlan(planId: string, data: Partial<TravelPlan>): Promise<TravelPlan> {
    const response = await this.api.put<StandardApiResponse<TravelPlan>>(`/v1/plans/${planId}`, data);
    return this.extractData(response);
  }

  async deletePlan(planId: string): Promise<void> {
    await this.api.delete(`/v1/plans/${planId}`);
  }

  async getPlanStatus(planId: string): Promise<{ status: string; progress: number }> {
    const response = await this.api.get<StandardApiResponse<{ status: string; progress: number }>>(`/v1/plans/${planId}/status`);
    return this.extractData(response);
  }

  async createShareLink(
    planId: string,
    permissions: string = 'read'
  ): Promise<{ shareToken: string; shareUrl: string }> {
    const response = await this.api.post<StandardApiResponse<{ shareToken: string; shareUrl: string }>>(`/v1/plans/${planId}/share`, { permissions });
    return this.extractData(response);
  }

  async getSharedPlan(shareToken: string): Promise<TravelPlan> {
    const response = await this.api.get<StandardApiResponse<TravelPlan>>(`/v1/shared/${shareToken}`);
    return this.extractData(response);
  }

  // Plan components endpoints
  async selectFlight(planId: string, flightId: string): Promise<void> {
    await this.api.put(`/v1/plans/${planId}/flights/${flightId}/select`);
  }

  async selectAccommodation(planId: string, accommodationId: string): Promise<void> {
    await this.api.put(`/v1/plans/${planId}/accommodations/${accommodationId}/select`);
  }

  async selectActivity(planId: string, activityId: string): Promise<void> {
    await this.api.put(`/v1/plans/${planId}/activities/${activityId}/select`);
  }

  async selectAttraction(planId: string, attractionId: string): Promise<void> {
    await this.api.put(`/v1/plans/${planId}/attractions/${attractionId}/select`);
  }

  async cancelPlan(planId: string): Promise<void> {
    await this.api.post(`/v1/plans/${planId}/cancel`);
  }
}

// Create and export the API service instance
const apiService = new ApiService();

export { apiService };
export default apiService;

// Export the ApiService class type for type checking
export type { ApiService };
