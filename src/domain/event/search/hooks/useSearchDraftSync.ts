import {
  type Dispatch,
  type FormEvent,
  type RefObject,
  type SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { useEventSearchUrlContext } from '../context/EventSearchUrlContext';
import { DEFAULT_SEARCH_FILTERS } from '../eventSearchUtils';
import type {
  EventSearchFilterKey,
  EventSearchFilters,
} from '../types/filterTypes';
import { revalidateDraftFilters } from './revalidateDraftFilters';

export type SearchCommitSource = 'submit' | 'direct' | null;

export type PendingSearchFocusSubmission = {
  id: number;
  childId: string;
  filters: EventSearchFilters;
};

export type UseSearchDraftSyncResult = {
  draftChildId: string;
  setDraftChildId: Dispatch<SetStateAction<string>>;
  draftFilters: EventSearchFilters;
  committedFilters: EventSearchFilters;
  submitButtonRef: RefObject<HTMLButtonElement | null>;
  searchSubmissionCount: number;
  lastCommitSource: SearchCommitSource;
  pendingFocusSubmission: PendingSearchFocusSubmission | null;
  clearPendingFocusSubmission: (submissionId?: number) => void;
  updateDraftFilter: <K extends EventSearchFilterKey>(
    key: K,
    value: EventSearchFilters[K]
  ) => void;
  commitDirectFilterChange: (nextFilters: EventSearchFilters) => void;
  submitSearch: (e?: Pick<FormEvent, 'preventDefault'>) => void;
  clearAllFilters: () => void;
  applyThemePathFilter: (slug: string) => void;
};

/**
 * Manages two-way synchronization between form-local draft state (`draftChildId`, `draftFilters`)
 * and URL-committed search state (`EventSearchUrlContext`), along with form submission,
 * direct filter mutations, and submit button focus continuity.
 */
export const useSearchDraftSync = (): UseSearchDraftSyncResult => {
  const {
    activeChildId,
    committedFilters,
    commitSearchToUrl,
    searchParamsKey,
    validOptions,
  } = useEventSearchUrlContext();

  const [draftChildId, setDraftChildId] = useState<string>(
    () => activeChildId || ''
  );
  const [draftFilters, setDraftFilters] =
    useState<EventSearchFilters>(committedFilters);
  const [searchSubmissionCount, setSearchSubmissionCount] = useState(0);
  const [lastCommitSource, setLastCommitSource] =
    useState<SearchCommitSource>(null);
  const [pendingFocusSubmission, setPendingFocusSubmission] =
    useState<PendingSearchFocusSubmission | null>(null);
  const submissionIdRef = useRef(0);

  // Reference to the main submit button, used as a focus fallback target for accessibility
  const submitButtonRef = useRef<HTMLButtonElement>(null);

  // --- Synchronization (URL -> Draft) ---
  // Keeps draft state in sync whenever external navigation or URL updates occur.
  // When only validOptions changes (options finish loading) without a URL change,
  // revalidate option-backed draft arrays in-place so unsubmitted user edits are preserved.
  const prevSearchParamsKeyRef = useRef(searchParamsKey);

  useEffect(() => {
    if (activeChildId) {
      setDraftChildId(activeChildId);
    }
  }, [activeChildId]);

  useEffect(() => {
    const urlChanged =
      searchParamsKey === undefined ||
      prevSearchParamsKeyRef.current !== searchParamsKey;

    if (urlChanged) {
      prevSearchParamsKeyRef.current = searchParamsKey;
      setDraftFilters(committedFilters);
      return;
    }

    if (validOptions) {
      setDraftFilters((prev) => revalidateDraftFilters(prev, validOptions));
    }
  }, [committedFilters, searchParamsKey, validOptions]);

  /**
   * Updates a single draft filter property without committing to URL.
   * Invoked by form inputs (e.g. checkboxes, selects, date inputs).
   */
  const updateDraftFilter = useCallback(
    <K extends EventSearchFilterKey>(
      key: K,
      value: EventSearchFilters[K]
    ) => {
      setDraftFilters((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const queueSubmitFocus = useCallback(
    (childId: string, filters: EventSearchFilters) => {
      const nextId = submissionIdRef.current + 1;
      submissionIdRef.current = nextId;
      setLastCommitSource('submit');
      setSearchSubmissionCount(nextId);
      setPendingFocusSubmission({
        id: nextId,
        childId,
        filters,
      });
    },
    []
  );

  const clearPendingFocusSubmission = useCallback((submissionId?: number) => {
    setPendingFocusSubmission((current) => {
      if (!current) return null;
      if (submissionId !== undefined && current.id !== submissionId) {
        return current;
      }
      return null;
    });
  }, []);

  /**
   * Commits filter updates to both draft state and URL parameters immediately.
   * Reused across direct actions (badge removal and clear-all).
   */
  const commitDirectFilterChange = useCallback(
    (nextFilters: EventSearchFilters) => {
      setDraftFilters(nextFilters);
      setLastCommitSource('direct');
      setPendingFocusSubmission(null);
      commitSearchToUrl(activeChildId || draftChildId, nextFilters);
    },
    [activeChildId, commitSearchToUrl, draftChildId]
  );

  /**
   * Commits the current draft form state to the URL, triggering an event search query
   * and updating the active filter badges.
   */
  const submitSearch = useCallback(
    (e?: Pick<FormEvent, 'preventDefault'>) => {
      e?.preventDefault();
      const targetChildId = draftChildId || activeChildId || '';
      commitSearchToUrl(draftChildId, draftFilters);
      queueSubmitFocus(targetChildId, draftFilters);
    },
    [
      activeChildId,
      commitSearchToUrl,
      draftChildId,
      draftFilters,
      queueSubmitFocus,
    ]
  );

  /**
   * Resets all search filters to their default values, commits immediately to URL,
   * and returns focus to the submit button for accessibility continuity.
   */
  const clearAllFilters = useCallback(() => {
    commitDirectFilterChange(DEFAULT_SEARCH_FILTERS);
    setTimeout(() => {
      submitButtonRef.current?.focus();
    }, 0);
  }, [commitDirectFilterChange]);

  /**
   * Quick-filter action: Sets theme path filter to a single slug and commits immediately.
   * Triggered by child theme path recommendation notifications/banners.
   */
  const applyThemePathFilter = useCallback(
    (slug: string) => {
      const nextChildId = activeChildId || draftChildId || '';
      const nextFilters: EventSearchFilters = {
        ...committedFilters,
        themePaths: [slug],
      };
      setDraftFilters(nextFilters);
      commitSearchToUrl(nextChildId, nextFilters);
      queueSubmitFocus(nextChildId, nextFilters);
    },
    [
      activeChildId,
      commitSearchToUrl,
      committedFilters,
      draftChildId,
      queueSubmitFocus,
    ]
  );

  return {
    draftChildId,
    setDraftChildId,
    draftFilters,
    committedFilters,
    submitButtonRef,
    searchSubmissionCount,
    lastCommitSource,
    pendingFocusSubmission,
    clearPendingFocusSubmission,
    updateDraftFilter,
    commitDirectFilterChange,
    submitSearch,
    clearAllFilters,
    applyThemePathFilter,
  };
};

export default useSearchDraftSync;
