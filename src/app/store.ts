import camperReducer from '@/features/camper/camper.slice';
import campersReducer from '@/features/campers/campers.slice';
import {
  favoritesListenerMiddleware,
  hydrateFavoritesFromStorage,
  initFavoritesCrossTabSync,
} from '@/features/favorites/favorites.persistence';
import favoritesReducer from '@/features/favorites/favorites.slice';
import { configureStore } from '@reduxjs/toolkit';

export const store = configureStore({
  reducer: {
    campers: campersReducer,
    camper: camperReducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }).prepend(favoritesListenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

hydrateFavoritesFromStorage(store.dispatch);
initFavoritesCrossTabSync(store.dispatch, store.getState);
