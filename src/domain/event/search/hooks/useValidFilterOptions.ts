import { useMemo } from 'react';

import type { FilterOptionsContext } from '../searchFilterUrlConfig';
import type { FilterOption } from '../types/filterTypes';
import { useAccessibilityOptions } from './useAccessibilityOptions';
import { useOccurrenceLanguageOptions } from './useOccurrenceLanguageOptions';
import { useThemePathOptions } from './useThemePathOptions';

export type UseValidFilterOptionsResult = {
  validOptions: FilterOptionsContext;
  themePathOptions: FilterOption[];
  accessibilityOptions: FilterOption[];
  languageOptions: FilterOption[];
};

const toOptionValues = (
  options: FilterOption[],
  loading: boolean,
  hasData?: boolean
): string[] | undefined => {
  const isReady = hasData ?? !loading;
  return isReady ? options.map((option) => option.value) : undefined;
};

/**
 * Loads event search filter option lists and builds `validOptions` for URL/draft validation.
 *
 * Keeps each option list `undefined` while its query is still pending without data, and returns
 * an array (including `[]` on an empty response) once loaded.
 */
export function useValidFilterOptions(): UseValidFilterOptionsResult {
  const {
    options: themePathOptions,
    loading: themePathLoading,
    hasData: hasThemePathData,
  } = useThemePathOptions();
  const {
    options: accessibilityOptions,
    loading: accessibilityLoading,
    hasData: hasAccessibilityData,
  } = useAccessibilityOptions();
  const {
    options: languageOptions,
    loading: languageLoading,
    hasData: hasLanguageData,
  } = useOccurrenceLanguageOptions();

  const validOptions = useMemo<FilterOptionsContext>(
    () => ({
      themePaths: toOptionValues(
        themePathOptions,
        themePathLoading,
        hasThemePathData
      ),
      accessibility: toOptionValues(
        accessibilityOptions,
        accessibilityLoading,
        hasAccessibilityData
      ),
      languages: toOptionValues(
        languageOptions,
        languageLoading,
        hasLanguageData
      ),
    }),
    [
      themePathOptions,
      themePathLoading,
      hasThemePathData,
      accessibilityOptions,
      accessibilityLoading,
      hasAccessibilityData,
      languageOptions,
      languageLoading,
      hasLanguageData,
    ]
  );

  return {
    validOptions,
    themePathOptions,
    accessibilityOptions,
    languageOptions,
  };
}
