import { resetList } from '@/features/campers/campers.slice';
import { fetchCampers } from '@/features/campers/campers.thunks';
import {
  buildSearchParamsFromFilters,
  parseFiltersFromSearch,
} from '@/features/campers/filtersUrl';
import { useAppDispatch } from '@/shared/hooks/redux';
import type {
  CamperEngine,
  CamperForm,
  CamperTransmission,
  Filters,
} from '@/shared/types';
import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import styles from './CamperFilters.module.css';

interface RadioOption<T extends string> {
  value: T;
  label: string;
}

const FORM_OPTIONS: RadioOption<CamperForm>[] = [
  { value: 'alcove', label: 'Alcove' },
  { value: 'panelTruck', label: 'Panel Van' },
  { value: 'fullyIntegrated', label: 'Integrated' },
  { value: 'semiIntegrated', label: 'Semi Integrated' },
];

const ENGINE_OPTIONS: RadioOption<CamperEngine>[] = [
  { value: 'diesel', label: 'Diesel' },
  { value: 'petrol', label: 'Petrol' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'electric', label: 'Electric' },
];

const TRANSMISSION_OPTIONS: RadioOption<CamperTransmission>[] = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' },
];

const MapIcon: React.FC = () => (
  <svg
    className={styles.locationIcon}
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7.5 3.75 2.5 5.417v10.833L7.5 14.583l5 1.667 5-1.667V3.75l-5 1.667-5-1.667Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M7.5 3.75v10.833M12.5 5.417V16.25"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

const ClearIcon: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

interface RadioGroupProps<T extends string> {
  legend: string;
  name: string;
  options: RadioOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
}

const RadioGroup = <T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
}: RadioGroupProps<T>) => (
  <fieldset className={styles.group}>
    <legend className={styles.groupLabel}>{legend}</legend>
    {options.map((option) => (
      <label key={option.value} className={styles.radioRow}>
        <input
          type="radio"
          name={name}
          className={styles.radio}
          checked={value === option.value}
          onChange={() => onChange(option.value)}
        />
        <span>{option.label}</span>
      </label>
    ))}
  </fieldset>
);

export const CamperFilters: React.FC = () => {
  const dispatch = useAppDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  // Parse current filters from URL
  const urlFilters = useMemo(
    () => parseFiltersFromSearch(searchParams),
    [searchParams]
  );

  // Local UI state for controlled inputs
  const [uiFilters, setUiFilters] = useState<Filters>(urlFilters);

  // Keep local UI in sync when URL changes externally (back/forward)
  useEffect(() => {
    setUiFilters(urlFilters);
  }, [urlFilters]);

  const handleLocationChange = (value: string) => {
    setUiFilters((prev) => ({ ...prev, location: value || undefined }));
  };

  const handleSearch = () => {
    const newParams = buildSearchParamsFromFilters(uiFilters);
    setSearchParams(newParams, { replace: true });
    dispatch(resetList());
    dispatch(fetchCampers({ page: 1, limit: 12, filters: uiFilters }));
  };

  const handleClear = () => {
    const empty: Filters = {};
    setUiFilters(empty);
    setSearchParams(new URLSearchParams(), { replace: true });
    dispatch(resetList());
    dispatch(fetchCampers({ page: 1, limit: 12, filters: empty }));
  };

  return (
    <div className={styles.card}>
      <div className={styles.locationBlock}>
        <label htmlFor="location" className={styles.groupLabel}>
          Location
        </label>
        <div className={styles.locationField}>
          <MapIcon />
          <input
            id="location"
            type="text"
            placeholder="Kyiv"
            value={uiFilters.location ?? ''}
            onChange={(e) => handleLocationChange(e.target.value)}
            className={styles.locationInput}
          />
        </div>
      </div>

      <h2 className={styles.title}>Filters</h2>

      <div className={styles.groups}>
        <RadioGroup
          legend="Camper form"
          name="form"
          options={FORM_OPTIONS}
          value={uiFilters.form}
          onChange={(form) => setUiFilters((prev) => ({ ...prev, form }))}
        />
        <RadioGroup
          legend="Engine"
          name="engine"
          options={ENGINE_OPTIONS}
          value={uiFilters.engine}
          onChange={(engine) => setUiFilters((prev) => ({ ...prev, engine }))}
        />
        <RadioGroup
          legend="Transmission"
          name="transmission"
          options={TRANSMISSION_OPTIONS}
          value={uiFilters.transmission}
          onChange={(transmission) =>
            setUiFilters((prev) => ({ ...prev, transmission }))
          }
        />
      </div>

      <div className={styles.actions}>
        <button
          onClick={handleSearch}
          type="button"
          className={styles.searchButton}
        >
          Search
        </button>
        <button
          onClick={handleClear}
          type="button"
          className={styles.clearButton}
        >
          <ClearIcon />
          Clear filters
        </button>
      </div>
    </div>
  );
};
