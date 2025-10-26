import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import plansSlice from './plansSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    plans: plansSlice,
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
