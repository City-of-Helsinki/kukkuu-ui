import { screen } from '@testing-library/react';

import { customRender as render } from '../../../../common/test/customRender';
import NotEligible from '../NotEligible';

it('renders snapshot correctly', () => {
  const { container } = render(<NotEligible />);
  expect(container).toMatchSnapshot();
});

it('renders a visually-hidden h1 and an accessible external link without a nested button', () => {
  render(<NotEligible />);

  const heading = screen.getByRole('heading', { level: 1, name: 'Voi harmi!' });
  expect(heading).toHaveClass('visually-hidden');

  const link = screen.getByRole('link', {
    name: /Löydä lapsille sopivia kulttuuritapahtumia täältä.*Avautuu uudessa välilehdessä/i,
  });
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  expect(link.querySelector('button')).toBeNull();
});
