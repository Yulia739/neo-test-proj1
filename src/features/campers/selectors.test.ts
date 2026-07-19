import type { RootState } from '@/app/store';
import type { Camper, PaginationState } from '@/shared/types';
import { describe, expect, it } from 'vitest';
import {
  selectCampers,
  selectError,
  selectHasError,
  selectHasMore,
  selectIsLoading,
  selectPagination,
} from './selectors';

const makeCamper = (id: string): Camper => ({
  id,
  name: `Camper ${id}`,
  price: 100,
  rating: 4,
  location: 'Kyiv',
  description: '',
  adults: 4,
  engine: '',
  transmission: '',
  details: {
    form: 'alcove',
    length: '',
    width: '',
    height: '',
    tank: '',
    consumption: '',
  },
  gallery: [],
  reviews: [],
  features: {
    airConditioner: 0,
    bathroom: 0,
    kitchen: 0,
    beds: 1,
    TV: 0,
    CD: 0,
    radio: 0,
    shower: 0,
    toilet: 0,
    freezer: 0,
    hob: 0,
    microwave: 0,
    gas: 0,
    water: 0,
  },
});

const makeState = (
  list: Camper[],
  pagination: Partial<PaginationState>
): RootState =>
  ({
    campers: {
      list,
      pagination: {
        page: 1,
        limit: 12,
        hasMore: true,
        status: 'idle',
        ...pagination,
      },
    },
  }) as RootState;

describe('campers selectors', () => {
  it('selectCampers returns the list', () => {
    const campers = [makeCamper('1'), makeCamper('2')];
    const state = makeState(campers, {});
    expect(selectCampers(state)).toBe(campers);
  });

  it('selectPagination returns the pagination slice', () => {
    const state = makeState([], { page: 3, hasMore: false });
    expect(selectPagination(state)).toEqual({
      page: 3,
      limit: 12,
      hasMore: false,
      status: 'idle',
    });
  });

  it('selectIsLoading is true only when status is loading', () => {
    expect(selectIsLoading(makeState([], { status: 'loading' }))).toBe(true);
    expect(selectIsLoading(makeState([], { status: 'succeeded' }))).toBe(false);
  });

  it('selectHasError is true only when status is failed', () => {
    expect(selectHasError(makeState([], { status: 'failed' }))).toBe(true);
    expect(selectHasError(makeState([], { status: 'idle' }))).toBe(false);
  });

  it('selectError surfaces the pagination error message', () => {
    const state = makeState([], { status: 'failed', error: 'Network error' });
    expect(selectError(state)).toBe('Network error');
  });

  it('selectHasMore reflects pagination.hasMore', () => {
    expect(selectHasMore(makeState([], { hasMore: true }))).toBe(true);
    expect(selectHasMore(makeState([], { hasMore: false }))).toBe(false);
  });
});
