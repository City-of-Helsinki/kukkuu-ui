import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import EventSearchResultsSkeleton from '../EventSearchResultsSkeleton';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => (key === 'common.loading' ? 'Ladataan' : key),
  }),
}));

describe('EventSearchResultsSkeleton', () => {
  it('renders accessible loading status and 3 skeleton cards by default', () => {
    const { container } = render(<EventSearchResultsSkeleton />);

    const skeleton = screen.getByTestId('event-search-results-skeleton');
    expect(skeleton).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Ladataan');

    // 1 header SkeletonText + 3 card SkeletonText blocks
    expect(screen.getAllByTestId('skeleton-text')).toHaveLength(4);
    expect(
      container.querySelectorAll('[aria-hidden="true"]').length
    ).toBeGreaterThan(0);
  });

  it('renders the requested number of skeleton cards', () => {
    render(<EventSearchResultsSkeleton cardCount={1} />);

    // 1 header SkeletonText + 1 card SkeletonText block
    expect(screen.getAllByTestId('skeleton-text')).toHaveLength(2);
  });
});
