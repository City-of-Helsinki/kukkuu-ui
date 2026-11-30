import React, { useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { useEventSearchUrlContext } from './EventSearchUrlContext';
import { useEventSearchFormContext } from './EventSearchFormContext';
import { useEventsSearch } from '../hooks/useEventsSearch';
import { useActiveChildName } from '../hooks/useActiveChildName';
import { useSearchFormSticky } from '../hooks/useSearchFormSticky';
import { useChildThemePathNotice } from '../hooks/useChildThemePathNotice';
import {
  parseSearchFiltersFromUrl,
  writeSearchFiltersToUrlParams,
} from '../eventSearchUtils';
import type { EventSearchFilters } from '../types/filterTypes';
import {
  EventSearchResultsUiContext,
  type EventSearchResultsUiContextType,
} from './EventSearchResultsUiContext';

const getCanonicalSearchKey = (
  childId: string | undefined,
  filters: EventSearchFilters
): string => {
  const rawParams = new URLSearchParams();
  writeSearchFiltersToUrlParams(rawParams, childId, filters);
  const normalizedFilters = parseSearchFiltersFromUrl(rawParams);
  const canonicalParams = new URLSearchParams();
  writeSearchFiltersToUrlParams(canonicalParams, childId, normalizedFilters);
  return canonicalParams.toString();
};

export type EventSearchResultsUiProviderProps = {
  children: React.ReactNode;
};

/**
 * Context provider that manages and distributes search results, active child metadata,
 * pagination state, sticky header state, dismissible notifications, and screen reader announcements.
 *
 * Coordinates data fetching via `useEventsSearch`, tracks scroll position for the sticky header,
 * and exposes action handlers to child components.
 */
export const EventSearchResultsUiProvider: React.FC<
  EventSearchResultsUiProviderProps
> = ({ children }) => {
  const { t } = useTranslation();
  const { activeChildId, committedFilters } = useEventSearchUrlContext();
  const {
    lastCommitSource,
    pendingFocusSubmission,
    clearPendingFocusSubmission,
  } = useEventSearchFormContext();

  // Fetch filtered and paginated events from Apollo query
  const eventsSearch = useEventsSearch({
    childId: activeChildId,
    filters: committedFilters,
    skip: !activeChildId,
  });

  // Resolve active child display name
  const activeChildName = useActiveChildName(eventsSearch.child);

  // Sticky header scroll observation and keyboard focus management
  const { searchFormRef, isSticky, focusChildSelector } = useSearchFormSticky();

  // Focus search results heading after explicit search submission completes
  const resultsHeadingRef = useRef<HTMLElement | null>(null);
  const lastFocusedSubmissionRef = useRef(0);
  const loadingSubmissionIdRef = useRef<number | null>(null);

  const activeSearchKey = useMemo(
    () => getCanonicalSearchKey(activeChildId, committedFilters),
    [activeChildId, committedFilters]
  );

  useEffect(() => {
    const hasPendingSubmission =
      lastCommitSource === 'submit' &&
      pendingFocusSubmission !== null &&
      pendingFocusSubmission.id > lastFocusedSubmissionRef.current;

    if (!hasPendingSubmission) {
      loadingSubmissionIdRef.current = null;
      return;
    }

    const submittedSearchKey = getCanonicalSearchKey(
      pendingFocusSubmission.childId,
      pendingFocusSubmission.filters
    );
    const resultsMatchSubmission = activeSearchKey === submittedSearchKey;

    if (!resultsMatchSubmission) {
      if (loadingSubmissionIdRef.current === pendingFocusSubmission.id) {
        loadingSubmissionIdRef.current = null;
        clearPendingFocusSubmission(pendingFocusSubmission.id);
      }
      return;
    }

    if (eventsSearch.loading) {
      loadingSubmissionIdRef.current = pendingFocusSubmission.id;
      return;
    }

    if (resultsHeadingRef.current) {
      lastFocusedSubmissionRef.current = pendingFocusSubmission.id;
      loadingSubmissionIdRef.current = null;
      clearPendingFocusSubmission(pendingFocusSubmission.id);
      resultsHeadingRef.current.scrollIntoView?.({
        behavior: 'smooth',
        block: 'start',
      });
      resultsHeadingRef.current.focus({ preventScroll: true });
    }
  }, [
    lastCommitSource,
    pendingFocusSubmission,
    activeSearchKey,
    eventsSearch.loading,
    eventsSearch.totalCount,
    eventsSearch.error,
    clearPendingFocusSubmission,
  ]);

  // Predefined theme path notification state and dismissal
  const { visibleChildThemePath, dismissThemePathNotice } =
    useChildThemePathNotice(eventsSearch.child?.themePath);

  // Accessible aria-live screen reader announcement
  const resultsAnnouncement = useMemo(() => {
    return t('search.results.announcement', {
      count: eventsSearch.totalCount,
      name: activeChildName,
    });
  }, [eventsSearch.totalCount, activeChildName, t]);

  const value = useMemo<EventSearchResultsUiContextType>(
    () => ({
      child: eventsSearch.child,
      activeChildName,
      events: eventsSearch.events,
      totalCount: eventsSearch.totalCount,
      remainingCount: eventsSearch.remainingCount,
      hasMore: eventsSearch.hasMore,
      loadMore: eventsSearch.loadMore,
      retry: eventsSearch.retry,
      isLoading: eventsSearch.loading,
      error: eventsSearch.error,
      isSticky,
      searchFormRef,
      resultsHeadingRef,
      focusChildSelector,
      visibleChildThemePath,
      dismissThemePathNotice,
      resultsAnnouncement,
    }),
    [
      eventsSearch.child,
      activeChildName,
      eventsSearch.events,
      eventsSearch.totalCount,
      eventsSearch.remainingCount,
      eventsSearch.hasMore,
      eventsSearch.loadMore,
      eventsSearch.retry,
      eventsSearch.loading,
      eventsSearch.error,
      isSticky,
      searchFormRef,
      resultsHeadingRef,
      focusChildSelector,
      visibleChildThemePath,
      dismissThemePathNotice,
      resultsAnnouncement,
    ]
  );

  return (
    <EventSearchResultsUiContext.Provider value={value}>
      {children}
    </EventSearchResultsUiContext.Provider>
  );
};

export default EventSearchResultsUiProvider;
