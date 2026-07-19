import {
  createDebouncedWrite,
  isEqual,
  read,
  STORAGE_KEY,
} from '@/shared/lib/favoritesStorage';
import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import {
  add,
  clear,
  hydrate,
  remove,
  toggle,
  type FavoritesState,
} from './favorites.slice';

interface FavoritesRootState {
  favorites: FavoritesState;
}

/**
 * Persists favorites to localStorage (debounced) whenever they change, and
 * keeps other tabs in sync via the storage event.
 */
export const favoritesListenerMiddleware = createListenerMiddleware();

const debouncedWrite = createDebouncedWrite(150);
let lastPersistedIds: string[] = [];

favoritesListenerMiddleware.startListening({
  matcher: isAnyOf(toggle, add, remove, clear),
  effect: (_action, listenerApi) => {
    const favorites = (listenerApi.getState() as FavoritesRootState).favorites;

    // Only write if the ids have actually changed
    if (
      !isEqual({ ids: lastPersistedIds, hydrated: true, version: 1 }, favorites)
    ) {
      lastPersistedIds = [...favorites.ids];
      debouncedWrite(favorites);
    }
  },
});

/**
 * Hydrate favorites from localStorage on store creation
 */
export const hydrateFavoritesFromStorage = (
  dispatch: (action: ReturnType<typeof hydrate>) => void
) => {
  const stored = read();
  dispatch(hydrate(stored ?? { ids: [], hydrated: true, version: 1 }));
};

/**
 * Listen for cross-tab favorites changes via the storage event
 */
export const initFavoritesCrossTabSync = (
  dispatch: (action: ReturnType<typeof hydrate>) => void,
  getState: () => FavoritesRootState
) => {
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      const newState = JSON.parse(e.newValue);
      const currentState = getState().favorites;

      // Only update if the new state is different
      if (!isEqual(currentState, newState)) {
        dispatch(hydrate(newState));
      }
    }
  };

  window.addEventListener('storage', handleStorageChange);

  return () => {
    window.removeEventListener('storage', handleStorageChange);
  };
};
