import React, { useEffect, useState } from 'react';
import { act, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { DEFAULT_SEARCH_FILTERS } from '../../eventSearchUtils';
import type { EventSearchFilters } from '../../types/filterTypes';
import {
  EventSearchFormContext,
  type EventSearchFormContextType,
} from '../EventSearchFormContext';
import {
  EventSearchUrlContext,
  type EventSearchUrlContextType,
} from '../EventSearchUrlContext';
import { useEventSearchResultsUiContext } from '../EventSearchResultsUiContext';
import EventSearchResultsUiProvider from '../EventSearchResultsUiProvider';
import type {
  PendingSearchFocusSubmission,
  SearchCommitSource,
} from '../../hooks/useSearchDraftSync';

const mockUseEventsSearch = vi.fn();

vi.mock('../../hooks/useEventsSearch', () => ({
  useEventsSearch: (...args: unknown[]) => mockUseEventsSearch(...args),
}));

vi.mock('../../hooks/useActiveChildName', () => ({
  useActiveChildName: () => 'Emma',
}));

vi.mock('../../hooks/useSearchFormSticky', () => ({
  useSearchFormSticky: () => ({
    searchFormRef: { current: null },
    isSticky: false,
    focusChildSelector: vi.fn(),
  }),
}));

vi.mock('../../hooks/useChildThemePathNotice', () => ({
  useChildThemePathNotice: () => ({
    visibleChildThemePath: null,
    dismissThemePathNotice: vi.fn(),
  }),
}));

const ResultsHeadingConsumer: React.FC = () => {
  const { resultsHeadingRef } = useEventSearchResultsUiContext();
  return (
    <h2
      ref={resultsHeadingRef as React.RefObject<HTMLHeadingElement>}
      tabIndex={-1}
    >
      Hakutulokset
    </h2>
  );
};

type HarnessState = {
  activeChildId: string;
  committedFilters: EventSearchFilters;
  lastCommitSource: SearchCommitSource;
  pendingFocusSubmission: PendingSearchFocusSubmission | null;
  loading: boolean;
  totalCount: number;
};

describe('EventSearchResultsUiProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderHarness = (initialState: HarnessState) => {
    const controller: {
      setState?: React.Dispatch<React.SetStateAction<HarnessState>>;
    } = {};
    const clearPendingSpy = vi.fn();

    const Harness: React.FC = () => {
      const [state, setState] = useState<HarnessState>(initialState);

      useEffect(() => {
        controller.setState = setState;
      }, [setState]);

      mockUseEventsSearch.mockReturnValue({
        child: null,
        events: [],
        totalCount: state.totalCount,
        remainingCount: 0,
        hasMore: false,
        loadMore: vi.fn(),
        retry: vi.fn(),
        loading: state.loading,
        error: undefined,
      });

      const clearPendingFocusSubmission = (submissionId?: number) => {
        clearPendingSpy(submissionId);
        setState((prev) => {
          if (!prev.pendingFocusSubmission) return prev;
          if (
            submissionId !== undefined &&
            prev.pendingFocusSubmission.id !== submissionId
          ) {
            return prev;
          }
          return { ...prev, pendingFocusSubmission: null };
        });
      };

      const urlContextValue: EventSearchUrlContextType = {
        activeChildId: state.activeChildId,
        committedFilters: state.committedFilters,
        hasChildren: true,
        commitSearchToUrl: vi.fn(),
      };

      const formContextValue: EventSearchFormContextType = {
        draftFilters: state.committedFilters,
        childrenOptions: [],
        selectedChildOptions: [],
        handleChildChange: vi.fn(),
        themePathOptions: [],
        accessibilityOptions: [],
        languageOptions: [],
        activeBadges: [],
        submitButtonRef: { current: null },
        searchSubmissionCount: state.pendingFocusSubmission?.id ?? 0,
        lastCommitSource: state.lastCommitSource,
        pendingFocusSubmission: state.pendingFocusSubmission,
        clearPendingFocusSubmission,
        updateDraftFilter: vi.fn(),
        submitSearch: vi.fn(),
        removeBadge: vi.fn(),
        clearAllFilters: vi.fn(),
        applyThemePathFilter: vi.fn(),
        registerBadgeRef: vi.fn(),
      };

      return (
        <EventSearchUrlContext.Provider value={urlContextValue}>
          <EventSearchFormContext.Provider value={formContextValue}>
            <EventSearchResultsUiProvider>
              <ResultsHeadingConsumer />
            </EventSearchResultsUiProvider>
          </EventSearchFormContext.Provider>
        </EventSearchUrlContext.Provider>
      );
    };

    render(<Harness />);

    const heading = screen.getByRole('heading', { name: 'Hakutulokset' });
    const focusSpy = vi.spyOn(heading, 'focus');
    const scrollIntoViewSpy = vi.fn();
    heading.scrollIntoView = scrollIntoViewSpy;

    return {
      heading,
      focusSpy,
      scrollIntoViewSpy,
      clearPendingSpy,
      updateState: (updater: (prev: HarnessState) => HarnessState) => {
        act(() => {
          controller.setState?.(updater);
        });
      },
    };
  };

  it('defers focusing until committed child and filters match the submitted search and loading finishes', () => {
    const submittedFilters: EventSearchFilters = {
      ...DEFAULT_SEARCH_FILTERS,
      themePaths: ['rytmi'],
    };

    const { focusSpy, clearPendingSpy, updateState } = renderHarness({
      activeChildId: 'child-1',
      committedFilters: DEFAULT_SEARCH_FILTERS,
      lastCommitSource: null,
      pendingFocusSubmission: null,
      loading: false,
      totalCount: 5,
    });

    // 1. User submits new filters, but URL/committedFilters have not updated yet
    updateState((prev) => ({
      ...prev,
      lastCommitSource: 'submit',
      pendingFocusSubmission: {
        id: 1,
        childId: 'child-1',
        filters: submittedFilters,
      },
    }));

    expect(focusSpy).not.toHaveBeenCalled();
    expect(clearPendingSpy).not.toHaveBeenCalled();

    // 2. URL updates to match submitted filters and Apollo starts loading
    updateState((prev) => ({
      ...prev,
      committedFilters: submittedFilters,
      loading: true,
    }));

    expect(focusSpy).not.toHaveBeenCalled();
    expect(clearPendingSpy).not.toHaveBeenCalled();

    // 3. Loading finishes for matching filters -> focuses heading once and clears pending state
    updateState((prev) => ({
      ...prev,
      loading: false,
      totalCount: 2,
    }));

    expect(focusSpy).toHaveBeenCalledTimes(1);
    expect(clearPendingSpy).toHaveBeenCalledWith(1);
  });

  it('does not refocus on subsequent history-triggered loads after a submission completes', () => {
    const submittedFilters: EventSearchFilters = {
      ...DEFAULT_SEARCH_FILTERS,
      themePaths: ['tarina'],
    };

    const { focusSpy, updateState } = renderHarness({
      activeChildId: 'child-1',
      committedFilters: DEFAULT_SEARCH_FILTERS,
      lastCommitSource: null,
      pendingFocusSubmission: null,
      loading: false,
      totalCount: 5,
    });

    // Complete an explicit search submission
    updateState((prev) => ({
      ...prev,
      committedFilters: submittedFilters,
      lastCommitSource: 'submit',
      pendingFocusSubmission: {
        id: 1,
        childId: 'child-1',
        filters: submittedFilters,
      },
      loading: false,
      totalCount: 3,
    }));

    expect(focusSpy).toHaveBeenCalledTimes(1);
    focusSpy.mockClear();

    // Browser Back triggers a new query load while lastCommitSource is still 'submit'
    updateState((prev) => ({
      ...prev,
      committedFilters: DEFAULT_SEARCH_FILTERS,
      loading: true,
    }));
    updateState((prev) => ({
      ...prev,
      loading: false,
      totalCount: 5,
    }));

    expect(focusSpy).not.toHaveBeenCalled();
  });

  it('cancels pending focus if history navigation changes URL away during load', () => {
    const submittedFilters: EventSearchFilters = {
      ...DEFAULT_SEARCH_FILTERS,
      themePaths: ['jalki'],
    };

    const { focusSpy, clearPendingSpy, updateState } = renderHarness({
      activeChildId: 'child-1',
      committedFilters: DEFAULT_SEARCH_FILTERS,
      lastCommitSource: null,
      pendingFocusSubmission: null,
      loading: false,
      totalCount: 5,
    });

    // Submit and enter loading state for matching search
    updateState((prev) => ({
      ...prev,
      committedFilters: submittedFilters,
      lastCommitSource: 'submit',
      pendingFocusSubmission: {
        id: 1,
        childId: 'child-1',
        filters: submittedFilters,
      },
      loading: true,
    }));

    // Navigate away via browser history before load completes
    updateState((prev) => ({
      ...prev,
      committedFilters: DEFAULT_SEARCH_FILTERS,
      loading: false,
    }));

    expect(clearPendingSpy).toHaveBeenCalledWith(1);
    expect(focusSpy).not.toHaveBeenCalled();
  });
});
