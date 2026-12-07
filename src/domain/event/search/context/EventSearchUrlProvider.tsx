import React, { useMemo } from 'react';

import { useActiveChild } from '../hooks/useActiveChild';
import { useInvalidChildUrlCleanup } from '../hooks/useInvalidChildUrlCleanup';
import { useSearchUrlParamsSync } from '../hooks/useSearchUrlParamsSync';
import { useValidFilterOptions } from '../hooks/useValidFilterOptions';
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
  const {
    validOptions,
    themePathOptions,
    accessibilityOptions,
    languageOptions,
  } = useValidFilterOptions();

  const { searchParams, committedFilters, commitSearchToUrl } =
    useSearchUrlParamsSync(validOptions);
  const searchParamsKey = searchParams.toString();
  useInvalidChildUrlCleanup();

  const value = useMemo<EventSearchUrlContextType>(
    () => ({
      activeChildId,
      committedFilters,
      hasChildren,
      commitSearchToUrl,
      searchParamsKey,
      validOptions,
      themePathOptions,
      accessibilityOptions,
      languageOptions,
    }),
    [
      activeChildId,
      committedFilters,
      hasChildren,
      commitSearchToUrl,
      searchParamsKey,
      validOptions,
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
