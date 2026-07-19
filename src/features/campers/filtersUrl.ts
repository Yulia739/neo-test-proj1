import type { Filters } from '@/shared/types';

/**
 * Parse filters from URL search params
 */
export const parseFiltersFromSearch = (
  searchParams: URLSearchParams
): Filters => {
  const location = searchParams.get('location') || undefined;
  const type = (searchParams.get('type') as Filters['type']) || undefined;
  const features =
    searchParams.get('features')?.split(',').filter(Boolean) || [];

  return {
    location,
    type,
    features,
  };
};

/**
 * Build search params from filters
 */
export const buildSearchParamsFromFilters = (
  filters: Filters
): URLSearchParams => {
  const params = new URLSearchParams();

  if (filters.location) {
    params.set('location', filters.location);
  }

  if (filters.type) {
    params.set('type', filters.type);
  }

  if (filters.features.length > 0) {
    params.set('features', filters.features.sort().join(','));
  }

  return params;
};
