import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import EventDetailsSkeleton from '../EventDetailsSkeleton';

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => (key === 'common.loading' ? 'Ladataan' : key),
  }),
}));

describe('EventDetailsSkeleton', () => {
  it('renders accessible loading status with decorative placeholders hidden from assistive tech', () => {
    const { container } = render(<EventDetailsSkeleton />);

    const skeleton = screen.getByTestId('event-details-skeleton');
    const status = screen.getByRole('status');
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveAttribute('aria-busy', 'true');
    expect(status).toHaveTextContent('Ladataan');
    expect(skeleton).not.toContainElement(status);

    // Decorative layout is hidden from assistive tech
    const decorativeRoot = skeleton.querySelector('[aria-hidden="true"]');
    expect(decorativeRoot).toBeInTheDocument();

    // No focusable elements inside the skeleton
    expect(
      container.querySelectorAll('a, button, input, select, textarea, [tabindex]')
    ).toHaveLength(0);
  });
});
