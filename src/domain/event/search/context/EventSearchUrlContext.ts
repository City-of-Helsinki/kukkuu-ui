import { createContext, useContext } from 'react';

import type { FilterOptionsContext } from '../searchFilterUrlConfig';
import type { EventSearchFilters, FilterOption } from '../types/filterTypes';

export type EventSearchUrlContextType = {
  activeChildId: string | undefined;
  committedFilters: EventSearchFilters;
  hasChildren: boolean;
  commitSearchToUrl: (childId: string, filters: EventSearchFilters) => void;
  searchParamsKey?: string;
  validOptions?: FilterOptionsContext;
  themePathOptions?: FilterOption[];
  accessibilityOptions?: FilterOption[];
  languageOptions?: FilterOption[];
};

export const EventSearchUrlContext =
  createContext<EventSearchUrlContextType | null>(null);

/**
 * Consumes {@link EventSearchUrlContext} and throws if called outside an `EventSearchUrlProvider`.
 */
export function useEventSearchUrlContext(): EventSearchUrlContextType {
  const context = useContext(EventSearchUrlContext);
  if (!context) {
    throw new Error(
      'useEventSearchUrlContext must be used within an EventSearchUrlProvider'
    );
  }
  return context;
}
