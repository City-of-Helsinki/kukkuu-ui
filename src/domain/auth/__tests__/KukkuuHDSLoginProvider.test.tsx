import React from 'react';
import { render, screen } from '@testing-library/react';
import type { SessionEndedHandlerProps } from 'hds-react';

import KukkuuHDSLoginProvider from '../KukkuuHDSLoginProvider';

let capturedSessionEndedProps: SessionEndedHandlerProps | undefined;

// In the real app, hds-react's SessionEndedHandler is always mounted inside
// LoginProvider and returns null until an OIDC/API-token session-ended error
// signal fires. We mock it here to render immediately so we can verify the
// localized content props passed by KukkuuHDSLoginProvider without fake timers.
vi.mock('hds-react', async (importOriginal) => {
  const mod = await importOriginal<typeof import('hds-react')>();
  return {
    ...mod,
    LoginProvider: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="hds-login-provider">{children}</div>
    ),
    SessionEndedHandler: (props: SessionEndedHandlerProps) => {
      capturedSessionEndedProps = props;
      return (
        <div role="dialog" aria-label={props.content.title}>
          <h2>{props.content.title}</h2>
          <p>{props.content.text}</p>
          <button type="button">{props.content.buttonText}</button>
        </div>
      );
    },
  };
});

describe('KukkuuHDSLoginProvider', () => {
  beforeEach(() => {
    capturedSessionEndedProps = undefined;
  });

  it('renders children and passes localized session-expired strings to SessionEndedHandler', () => {
    render(
      <KukkuuHDSLoginProvider>
        <div>Child content</div>
      </KukkuuHDSLoginProvider>
    );

    expect(screen.getByText('Child content')).toBeInTheDocument();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(capturedSessionEndedProps?.content).toEqual({
      title: 'Istuntosi on vanhentunut',
      text: 'Istuntosi on vanhentunut. Ole hyvä ja kirjaudu sisään uudelleen',
      buttonText: 'Kirjaudu ulos',
      closeButtonLabelText: 'Kirjaudu ulos',
    });
  });
});
