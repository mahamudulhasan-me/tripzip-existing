import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EnhancedItineraryData } from '../types/itinerary';

export interface LocationDetails {
  name?: string;
  latitude?: number;
  longitude?: number;
  place_id?: string;
}

export interface UserInputs {
  // Required fields
  origin: string;
  originLocation?: LocationDetails;
  startDate: string;
  endDate: string;
  budgetCategory: string;
  budgetCurrency: string;
  travelerCount: number;
  
  // Destination selection
  destinationCountry: string;
  selectedCities?: string[];
  selectedCitiesDetails?: { [cityName: string]: LocationDetails };
  
  // Traveler information for visa requirements
  nationality: string;

  // Optional advanced preferences
  travelerTypes?: string[];
  travelStyle?: string[];
  accommodationType?: string[];
  transportationModes?: string[];
  activityPreferences?: string[];
  dietaryRestrictions?: string[];
  accessibilityNeeds?: string[];
  mustHave?: string[];
  mustAvoid?: string[];
}

export interface TravelPlan {
  id: string;
  title: string;
  status: 'draft' | 'processing' | 'completed' | 'failed';
  progress: number;
  creditsUsed: number;
  userInputs?: UserInputs;
  currentItinerary?: EnhancedItineraryData;
  createdAt: string;
  updatedAt: string;
}

export interface PlanProgress {
  planId: string;
  progress: number;
  currentStep: string;
  estimatedTimeRemaining?: number;
  error?: string;
}

interface PlansState {
  plans: TravelPlan[];
  currentPlan: TravelPlan | null;
  isLoading: boolean;
  isCreating: boolean;
  error: string | null;
  progress: PlanProgress | null;
}

const initialState: PlansState = {
  plans: [],
  currentPlan: null,
  isLoading: false,
  isCreating: false,
  error: null,
  progress: null,
};

const plansSlice = createSlice({
  name: 'plans',
  initialState,
  reducers: {
    fetchPlansStart: state => {
      state.isLoading = true;
      state.error = null;
    },
    fetchPlansSuccess: (state, action: PayloadAction<TravelPlan[]>) => {
      state.isLoading = false;
      state.plans = action.payload;
      state.error = null;
    },
    fetchPlansFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    createPlanStart: state => {
      state.isCreating = true;
      state.error = null;
    },
    createPlanSuccess: (state, action: PayloadAction<TravelPlan>) => {
      state.isCreating = false;
      state.plans.unshift(action.payload);
      state.currentPlan = action.payload;
      state.error = null;
    },
    createPlanFailure: (state, action: PayloadAction<string>) => {
      state.isCreating = false;
      state.error = action.payload;
    },
    setCurrentPlan: (state, action: PayloadAction<TravelPlan>) => {
      state.currentPlan = action.payload;
    },
    updatePlanProgress: (state, action: PayloadAction<PlanProgress>) => {
      state.progress = action.payload;
      // Update the plan in the list if it exists
      const planIndex = state.plans.findIndex(p => p.id === action.payload.planId);
      if (planIndex !== -1) {
        state.plans[planIndex].progress = action.payload.progress;
        if (action.payload.error) {
          state.plans[planIndex].status = 'failed';
        }
      }
      // Update current plan if it matches
      if (state.currentPlan?.id === action.payload.planId) {
        state.currentPlan.progress = action.payload.progress;
        if (action.payload.error) {
          state.currentPlan.status = 'failed';
        }
      }
    },
    planCompleted: (state, action: PayloadAction<{ planId: string; itinerary: EnhancedItineraryData }>) => {
      const planIndex = state.plans.findIndex(p => p.id === action.payload.planId);
      if (planIndex !== -1) {
        state.plans[planIndex].status = 'completed';
        state.plans[planIndex].progress = 100;
        state.plans[planIndex].currentItinerary = action.payload.itinerary;
      }
      if (state.currentPlan?.id === action.payload.planId) {
        state.currentPlan.status = 'completed';
        state.currentPlan.progress = 100;
        state.currentPlan.currentItinerary = action.payload.itinerary;
      }
      state.progress = null;
    },
    deletePlan: (state, action: PayloadAction<string>) => {
      state.plans = state.plans.filter(p => p.id !== action.payload);
      if (state.currentPlan?.id === action.payload) {
        state.currentPlan = null;
      }
    },
    clearError: state => {
      state.error = null;
    },
    clearProgress: state => {
      state.progress = null;
    },
    updatePlanStatus: (state, action: PayloadAction<{ planId: string; status: string; progress?: number }>) => {
      const { planId, status, progress } = action.payload;
      
      // Update plan in the list
      const planIndex = state.plans.findIndex(p => p.id === planId);
      if (planIndex !== -1) {
        state.plans[planIndex].status = status as any;
        if (progress !== undefined) {
          state.plans[planIndex].progress = progress;
        }
      }
      
      // Update current plan if it matches
      if (state.currentPlan?.id === planId) {
        state.currentPlan.status = status as any;
        if (progress !== undefined) {
          state.currentPlan.progress = progress;
        }
      }
    },
    planCancelled: (state, action: PayloadAction<string>) => {
      const planId = action.payload;
      
      // Update plan status to cancelled
      const planIndex = state.plans.findIndex(p => p.id === planId);
      if (planIndex !== -1) {
        state.plans[planIndex].status = 'failed';
        state.plans[planIndex].progress = 0;
      }
      
      if (state.currentPlan?.id === planId) {
        state.currentPlan.status = 'failed';
        state.currentPlan.progress = 0;
      }
      
      // Clear progress
      state.progress = null;
    },
  },
});

export const {
  fetchPlansStart,
  fetchPlansSuccess,
  fetchPlansFailure,
  createPlanStart,
  createPlanSuccess,
  createPlanFailure,
  setCurrentPlan,
  updatePlanProgress,
  planCompleted,
  deletePlan,
  clearError,
  clearProgress,
  updatePlanStatus,
  planCancelled,
} = plansSlice.actions;

export default plansSlice.reducer;
