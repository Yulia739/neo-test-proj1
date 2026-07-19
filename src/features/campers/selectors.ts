import type { RootState } from '@/app/store';
import { createSelector } from '@reduxjs/toolkit';

const selectCampersState = (state: RootState) => state.campers;

export const selectCampers = createSelector(
  [selectCampersState],
  (campers) => campers.list
);

export const selectPagination = createSelector(
  [selectCampersState],
  (campers) => campers.pagination
);

export const selectIsLoading = createSelector(
  [selectPagination],
  (pagination) => pagination.status === 'loading'
);

export const selectHasError = createSelector(
  [selectPagination],
  (pagination) => pagination.status === 'failed'
);

export const selectError = createSelector(
  [selectPagination],
  (pagination) => pagination.error
);

export const selectHasMore = createSelector(
  [selectPagination],
  (pagination) => pagination.hasMore
);
