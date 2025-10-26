import { User } from '../store/authSlice';
import { TravelPlan, UserInputs } from '../store/plansSlice';

declare class ApiService {
  // Authentication endpoints
  login(email: string, password: string): Promise<{ user: User; token: string }>;
  register(email: string, password: string, displayName: string): Promise<{ user: User; token: string }>;
  googleAuth(credential: string): Promise<{ user: User; token: string }>;
  appleAuth(token: string): Promise<{ user: User; token: string }>;
  refreshToken(): Promise<{ token: string }>;
  logout(): Promise<void>;
  requestPasswordReset(email: string): Promise<void>;
  resetPassword(token: string, password: string): Promise<void>;

  // User endpoints
  getProfile(): Promise<User>;
  updateProfile(data: Partial<User>): Promise<User>;
  getCredits(): Promise<{ credits: number }>;
  purchaseCredits(amount: number, paymentMethodId: string): Promise<{ credits: number }>;

  // Travel plans endpoints
  getPlans(): Promise<TravelPlan[]>;
  getPlan(planId: string): Promise<TravelPlan>;
  createPlan(title: string, userInputs: UserInputs): Promise<TravelPlan>;
  updatePlan(planId: string, data: Partial<TravelPlan>): Promise<TravelPlan>;
  deletePlan(planId: string): Promise<void>;
  getPlanStatus(planId: string): Promise<{ status: string; progress: number }>;
  createShareLink(planId: string, permissions?: string): Promise<{ shareToken: string; shareUrl: string }>;
  getSharedPlan(shareToken: string): Promise<TravelPlan>;

  // Plan components endpoints
  selectFlight(planId: string, flightId: string): Promise<void>;
  selectAccommodation(planId: string, accommodationId: string): Promise<void>;
  selectActivity(planId: string, activityId: string): Promise<void>;
  selectAttraction(planId: string, attractionId: string): Promise<void>;
  cancelPlan(planId: string): Promise<void>;
}

declare const apiService: ApiService;

export { apiService };
export default apiService;
