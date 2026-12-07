import React, { useMemo } from 'react';

import { useActiveChild } from '../hooks/useActiveChild';
import { useInvalidChildUrlCleanup } from '../hooks/useInvalidChildUrlCleanup';
import { useSearchUrlParamsSync } from '../hooks/useSearchUrlParamsSync';
import { useThemePathOptions } from '../hooks/useThemePathOptions';
import { useAccessibilityOptions } from '../hooks/useAccessibilityOptions';
import { useOccurrenceLanguageOptions } from '../hooks/useOccurrenceLanguageOptions';
import type { FilterOptionsContext } from '../searchFilterUrlConfig';
import {
  EventSearchUrlContext,
  EventSearchUrlContextType,
} from './EventSearchUrlContext';

export type EventSearchUrlProviderProps = {
  children: React.ReactNode;
};

/**
 * Context provider that manages URL-synchronized state for the event search feature.
 *
 * Coordinates reading/writing search filters to query parameters, validates URL filter values
 * against known option lists once loaded, and sanitizes invalid or foreign child IDs from the URL
 * by falling back to the guardian's first child.
 *
 * @param props - Component props containing children to render.
 */
export const EventSearchUrlProvider: React.FC<EventSearchUrlProviderProps> = ({
  children,
}) => {
  const { activeChildId, hasChildren } = useActiveChild();
  const { options: themePathOptions } = useThemePathOptions();
  const { options: accessibilityOptions } = useAccessibilityOptions();
  const { options: languageOptions } = useOccurrenceLanguageOptions();

  const validOptions = useMemo<FilterOptionsContext>(
    () => ({
      themePaths:
        themePathOptions.length > 0
          ? themePathOptions.map((o) => o.value)
          : undefined,
      accessibility:
        accessibilityOptions.length > 0
          ? accessibilityOptions.map((o) => o.value)
          : undefined,
      languages:
        languageOptions.length > 0
          ? languageOptions.map((o) => o.value)
          : undefined,
    }),
    [themePathOptions, accessibilityOptions, languageOptions]
  );

  const { committedFilters, commitSearchToUrl } =
    useSearchUrlParamsSync(validOptions);
  useInvalidChildUrlCleanup();

  const value = useMemo<EventSearchUrlContextType>(
    () => ({
      activeChildId,
      committedFilters,
      hasChildren,
      commitSearchToUrl,
      themePathOptions,
      accessibilityOptions,
      languageOptions,
    }),
    [
      activeChildId,
      committedFilters,
      hasChildren,
      commitSearchToUrl,
      themePathOptions,
      accessibilityOptions,
      languageOptions,
    ]
  );

  return (
    <EventSearchUrlContext.Provider value={value}>
      {children}
    </EventSearchUrlContext.Provider>
  );
};

export default EventSearchUrlProvider;
