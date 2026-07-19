import type { Camper, PaginationState } from '@/shared/types';
import { createSlice } from '@reduxjs/toolkit';
import { fetchCampers, fetchMoreCampers } from './campers.thunks';

interface CampersState {
  list: Camper[];
  pagination: PaginationState;
}

const initialState: CampersState = {
  list: [],
  pagination: {
    page: 1,
    limit: 4,
    hasMore: true,
    status: 'idle',
  },
};

const campersSlice = createSlice({
  name: 'campers',
  initialState,
  reducers: {
    resetList: (state) => {
      state.list = [];
      state.pagination.page = 1;
      state.pagination.hasMore = true;
      state.pagination.status = 'idle';
      state.pagination.error = undefined;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchCampers
      .addCase(fetchCampers.pending, (state) => {
        state.pagination.status = 'loading';
        state.pagination.error = undefined;
      })
      .addCase(fetchCampers.fulfilled, (state, action) => {
        state.pagination.status = 'succeeded';
        state.list = action.payload.data;
        state.pagination.hasMore = action.payload.hasMore;
        state.pagination.page = 1;
        state.pagination.error = undefined;
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.pagination.status = 'failed';
        state.pagination.error = action.payload as string;
      })
      // fetchMoreCampers
      .addCase(fetchMoreCampers.pending, (state) => {
        state.pagination.status = 'loading';
        state.pagination.error = undefined;
      })
      .addCase(fetchMoreCampers.fulfilled, (state, action) => {
        state.pagination.status = 'succeeded';
        state.list = [...state.list, ...action.payload.data];
        state.pagination.hasMore = action.payload.hasMore;
        state.pagination.page += 1;
        state.pagination.error = undefined;
      })
      .addCase(fetchMoreCampers.rejected, (state, action) => {
        state.pagination.status = 'failed';
        state.pagination.error = action.payload as string;
      });
  },
});

export const { resetList } = campersSlice.actions;

export default campersSlice.reducer;
