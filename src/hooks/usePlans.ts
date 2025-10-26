import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { RootState } from '../store/store';
import {
  fetchPlansStart,
  fetchPlansSuccess,
  fetchPlansFailure,
  createPlanStart,
  createPlanSuccess,
  createPlanFailure,
  setCurrentPlan,
  deletePlan,
  clearError,
} from '../store/plansSlice';
import { UserInputs } from '../store/plansSlice';
import { apiService } from '../services/api';

export const usePlans = () => {
  const dispatch = useDispatch();
  const plansState = useSelector((state: RootState) => state.plans);

  const fetchPlans = useCallback(async () => {
    try {
      dispatch(fetchPlansStart());
      const plans = await apiService.getPlans();
      dispatch(fetchPlansSuccess(plans.items));
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to fetch plans';
      dispatch(fetchPlansFailure(message));
      return { success: false, error: message };
    }
  }, [dispatch]);

  const createPlan = useCallback(async (title: string, userInputs: UserInputs) => {
    try {
      dispatch(createPlanStart());
      const plan = await apiService.createPlan(title, userInputs);
      dispatch(createPlanSuccess(plan));
      return { success: true, plan };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to create plan';
      dispatch(createPlanFailure(message));
      return { success: false, error: message };
    }
  }, [dispatch]);

  const getPlan = useCallback(async (planId: string) => {
    // Check if we already have this plan in state
    // if (plansState.currentPlan?.id === planId) {
    //   return { success: true, plan: plansState.currentPlan };
    // }
    
    // Only make API call if we don't have the plan
    try {
      const plan = await apiService.getPlan(planId);
      dispatch(setCurrentPlan(plan));
      return { success: true, plan };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to fetch plan';
      return { success: false, error: message };
    }
  }, [dispatch]);  

  const removePlan = useCallback(async (planId: string) => {
    try {
      await apiService.deletePlan(planId);
      dispatch(deletePlan(planId));
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to delete plan';
      return { success: false, error: message };
    }
  }, [dispatch]);

  const createShareLink = useCallback(async (planId: string, permissions: string = 'read') => {
    try {
      const response = await apiService.createShareLink(planId, permissions);
      return { success: true, ...response };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to create share link';
      return { success: false, error: message };
    }
  }, []);

  const getSharedPlan = useCallback(async (shareToken: string) => {
    try {
      const plan = await apiService.getSharedPlan(shareToken);
      return { success: true, plan };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to fetch shared plan';
      return { success: false, error: message };
    }
  }, []);

  const cancelPlan = useCallback(async (planId: string) => {
    try {
      await apiService.cancelPlan(planId);
      // Refresh the current plan to get updated status
      if (plansState.currentPlan?.id === planId) {
        await getPlan(planId);
      }
      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to cancel plan';
      return { success: false, error: message };
    }
  }, [plansState.currentPlan?.id, getPlan]);

  const selectComponent = useCallback(async (
    planId: string,
    componentId: string,
    type: 'flights' | 'accommodations' | 'activities' | 'attractions'
  ) => {
    try {
      switch (type) {
        case 'flights':
          await apiService.selectFlight(planId, componentId);
          break;
        case 'accommodations':
          await apiService.selectAccommodation(planId, componentId);
          break;
        case 'activities':
          await apiService.selectActivity(planId, componentId);
          break;
        case 'attractions':
          await apiService.selectAttraction(planId, componentId);
          break;
      }

      // Refresh the current plan to get updated selection state
      if (plansState.currentPlan?.id === planId) {
        await getPlan(planId);
      }

      return { success: true };
    } catch (error: any) {
      const message = error.response?.data?.detail || 'Failed to select component';
      return { success: false, error: message };
    }
  }, [plansState.currentPlan?.id, getPlan]);

  return {
    ...plansState,
    fetchPlans,
    createPlan,
    getPlan,
    removePlan,
    cancelPlan,
    createShareLink,
    getSharedPlan,
    selectComponent,
    clearError: () => dispatch(clearError()),
  };
};
