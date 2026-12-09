import { screen } from '@testing-library/react';

import { customRender as render } from '../../../test/customRender';
import GiveFeedbackButton from '../GiveFeedbackButton';

describe('GiveFeedbackButton', () => {
  it('renders a link with the feedback label', () => {
    render(<GiveFeedbackButton />, []);

    const feedbackLink = screen.getByRole('link', {
      name: 'Anna palautetta Helsingin kulttuurilapset -palvelusta',
    });
    expect(feedbackLink).toBeInTheDocument();
    expect(feedbackLink).toHaveAttribute(
      'href',
      'https://palautteet.hel.fi/'
    )
  });
});
