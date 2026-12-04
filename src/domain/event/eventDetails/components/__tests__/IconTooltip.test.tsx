import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { customRender as render } from '../../../../../common/test/customRender';
import { IconTooltip } from '../IconTooltip';

describe('IconTooltip', () => {
  it('renders trigger button with accessible label and opens on hover and focus', async () => {
    const user = userEvent.setup();

    render(
      <IconTooltip
        label="Test label"
        icon={<span data-testid="icon">icon</span>}
      >
        <span>Tooltip body content</span>
      </IconTooltip>
    );

    const trigger = screen.getByRole('button', { name: 'Test label' });
    expect(trigger).toBeInTheDocument();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Hover opens tooltip
    await user.hover(trigger);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Tooltip body content');

    // Unhover closes tooltip
    await user.unhover(trigger);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Tab focuses trigger and opens tooltip
    await user.tab();
    expect(trigger).toHaveFocus();
    expect(screen.getByRole('tooltip')).toHaveTextContent('Tooltip body content');

    // Escape closes tooltip
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('opens on click', async () => {
    const user = userEvent.setup();

    render(
      <IconTooltip
        label="Click test"
        icon={<span>icon</span>}
      >
        <span>Popup</span>
      </IconTooltip>
    );

    const trigger = screen.getByRole('button', { name: 'Click test' });
    await user.click(trigger);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Popup');

    // Second click closes tooltip
    await user.click(trigger);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Third click reopens tooltip and Escape closes it
    await user.click(trigger);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Popup');

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('toggles open and closed with keyboard Enter when focused', async () => {
    const user = userEvent.setup();

    render(
      <IconTooltip label="Keyboard toggle" icon={<span>icon</span>}>
        <span>Keyboard popup</span>
      </IconTooltip>
    );

    const trigger = screen.getByRole('button', { name: 'Keyboard toggle' });
    await user.tab();
    expect(trigger).toHaveFocus();
    expect(screen.getByRole('tooltip')).toHaveTextContent('Keyboard popup');

    await user.keyboard('{Enter}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    await user.keyboard('{Enter}');
    expect(screen.getByRole('tooltip')).toHaveTextContent('Keyboard popup');
  });

  it('keeps tooltip open on first pointer click after hover, but toggles closed on keyboard activation after hover', async () => {
    const user = userEvent.setup();

    render(
      <IconTooltip label="Hover and activate" icon={<span>icon</span>}>
        <span>Hover popup</span>
      </IconTooltip>
    );

    const trigger = screen.getByRole('button', { name: 'Hover and activate' });

    // Hover opens tooltip; first pointer click keeps it open
    await user.hover(trigger);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Hover popup');

    await user.click(trigger);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Hover popup');

    // Reset by unhovering and blurring
    await user.unhover(trigger);
    trigger.blur();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();

    // Hover opens tooltip; keyboard Enter while focused toggles it closed immediately
    await user.hover(trigger);
    expect(screen.getByRole('tooltip')).toHaveTextContent('Hover popup');

    trigger.focus();
    await user.keyboard('{Enter}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
