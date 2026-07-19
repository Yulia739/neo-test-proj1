import { describe, expect, it } from 'vitest';
import reducer, {
  add,
  clear,
  hydrate,
  remove,
  toggle,
  type FavoritesState,
} from './favorites.slice';

const initialState: FavoritesState = {
  ids: [],
  hydrated: false,
  version: 1,
};

describe('favorites.slice', () => {
  it('toggle adds an id when not present', () => {
    const state = reducer(initialState, toggle('1'));
    expect(state.ids).toEqual(['1']);
  });

  it('toggle removes an id when already present', () => {
    const state = reducer({ ...initialState, ids: ['1', '2'] }, toggle('1'));
    expect(state.ids).toEqual(['2']);
  });

  it('add is idempotent', () => {
    const once = reducer(initialState, add('1'));
    const twice = reducer(once, add('1'));
    expect(twice.ids).toEqual(['1']);
  });

  it('remove is a no-op for an id that is not present', () => {
    const state = reducer({ ...initialState, ids: ['1'] }, remove('2'));
    expect(state.ids).toEqual(['1']);
  });

  it('hydrate replaces ids and marks state as hydrated', () => {
    const state = reducer(
      initialState,
      hydrate({ ids: ['1', '2'], hydrated: true, version: 1 })
    );
    expect(state).toEqual({ ids: ['1', '2'], hydrated: true, version: 1 });
  });

  it('clear empties ids without touching hydrated/version', () => {
    const state = reducer(
      { ids: ['1', '2'], hydrated: true, version: 1 },
      clear()
    );
    expect(state).toEqual({ ids: [], hydrated: true, version: 1 });
  });
});
