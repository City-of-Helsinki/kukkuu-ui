import React from 'react';
import { MockedProvider, type MockedResponse } from '@apollo/client/testing';
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { accessibilitiesQuery } from '../../../queries/accessibilitiesQuery';
import { occurrenceLanguagesQuery } from '../../../queries/occurrenceLanguagesQuery';
import { themePathsQuery } from '../../../queries/themePathsQuery';
import { useValidFilterOptions } from '../useValidFilterOptions';

const emptyMocks: MockedResponse[] = [
  {
    request: { query: themePathsQuery },
    result: { data: { themePaths: { edges: [] } } },
  },
  {
    request: { query: accessibilitiesQuery },
    result: { data: { accessibilities: { edges: [] } } },
  },
  {
    request: { query: occurrenceLanguagesQuery },
    result: { data: { languages: { edges: [] } } },
  },
];

const populatedMocks: MockedResponse[] = [
  {
    request: { query: themePathsQuery },
    result: {
      data: {
        themePaths: {
          edges: [
            {
              node: {
                __typename: 'ThemePathNode',
                id: 'tp-1',
                slug: 'rytmi',
                name: 'Rytmi',
                description: '',
                parent: null,
              },
            },
          ],
        },
      },
    },
  },
  {
    request: { query: accessibilitiesQuery },
    result: {
      data: {
        accessibilities: {
          edges: [
            {
              node: {
                __typename: 'AccessibilityNode',
                id: 'acc-1',
                slug: 'sensory',
                name: 'Sensory',
                description: '',
              },
            },
          ],
        },
      },
    },
  },
  {
    request: { query: occurrenceLanguagesQuery },
    result: {
      data: {
        languages: {
          edges: [
            {
              node: {
                __typename: 'LanguageNode',
                id: 'lang-1',
                alpha3Code: 'fin',
                name: 'Suomi',
                canBeOccurrenceLanguage: true,
              },
            },
          ],
        },
      },
    },
  },
];

describe('useValidFilterOptions', () => {
  const createWrapper =
    (mocks: MockedResponse[]) =>
    ({ children }: { children: React.ReactNode }) => (
      <MockedProvider mocks={mocks}>{children}</MockedProvider>
    );

  it('keeps validOptions fields undefined while queries are pending and resolves to [] on empty responses', async () => {
    const { result } = renderHook(() => useValidFilterOptions(), {
      wrapper: createWrapper(emptyMocks),
    });

    expect(result.current.validOptions).toEqual({
      themePaths: undefined,
      accessibility: undefined,
      languages: undefined,
    });

    await waitFor(() => {
      expect(result.current.validOptions).toEqual({
        themePaths: [],
        accessibility: [],
        languages: [],
      });
    });
  });

  it('maps loaded option values into validOptions', async () => {
    const { result } = renderHook(() => useValidFilterOptions(), {
      wrapper: createWrapper(populatedMocks),
    });

    await waitFor(() => {
      expect(result.current.validOptions).toEqual({
        themePaths: ['rytmi'],
        accessibility: ['sensory'],
        languages: ['fin'],
      });
    });
  });
});
