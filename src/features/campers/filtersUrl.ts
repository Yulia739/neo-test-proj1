import type {
  CamperEngine,
  CamperForm,
  CamperTransmission,
  Filters,
} from '@/shared/types';

const FORMS: CamperForm[] = [
  'alcove',
  'panelTruck',
  'fullyIntegrated',
  'semiIntegrated',
];

const ENGINES: CamperEngine[] = ['diesel', 'petrol', 'hybrid', 'electric'];

const TRANSMISSIONS: CamperTransmission[] = ['automatic', 'manual'];

const parseEnumParam = <T extends string>(
  searchParams: URLSearchParams,
  key: string,
  allowed: T[]
): T | undefined => {
  const value = searchParams.get(key);
  return allowed.includes(value as T) ? (value as T) : undefined;
};

/**
 * Parse filters from URL search params
 */
export const parseFiltersFromSearch = (
  searchParams: URLSearchParams
): Filters => {
  return {
    location: searchParams.get('location') || undefined,
    form: parseEnumParam(searchParams, 'form', FORMS),
    engine: parseEnumParam(searchParams, 'engine', ENGINES),
    transmission: parseEnumParam(searchParams, 'transmission', TRANSMISSIONS),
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

  if (filters.form) {
    params.set('form', filters.form);
  }

  if (filters.engine) {
    params.set('engine', filters.engine);
  }

  if (filters.transmission) {
    params.set('transmission', filters.transmission);
  }

  return params;
};
