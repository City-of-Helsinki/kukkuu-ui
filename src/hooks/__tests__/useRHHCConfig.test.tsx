import { render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, useLocation } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

import useRHHCConfig from '../useRHHCConfig';

const LocationDisplay = () => {
  const location = useLocation();
  return <span data-testid="current-path">{location.pathname}</span>;
};

describe('useRHHCConfig', () => {
  it('configures A component with React Router navigation and preserves attributes', () => {
    const { result } = renderHook(() => useRHHCConfig(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });

    const AComponent = result.current.components?.A;
    expect(AComponent).toBeDefined();

    const aElement = AComponent!({
      href: '/fi/pages/tietoa',
      children: 'Tietoa meistä',
    });
    expect(aElement.props.to).toBe('/fi/pages/tietoa');

    const { container } = render(<MemoryRouter>{aElement}</MemoryRouter>);

    const links = container.querySelectorAll('a');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', '/fi/pages/tietoa');
  });

  it('handles empty or missing href gracefully in A and passes additional HTML attributes', () => {
    const { result } = renderHook(() => useRHHCConfig(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });

    const AComponent = result.current.components?.A;
    const aElement = AComponent!({
      className: 'custom-link-class',
      'aria-label': 'Custom Link',
      children: 'Link with no href',
    });

    expect(aElement.props.to).toBe('');
    expect(aElement.props.className).toBe('custom-link-class');
    expect(aElement.props['aria-label']).toBe('Custom Link');

    const { container } = render(<MemoryRouter>{aElement}</MemoryRouter>);
    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', '/');
    expect(link).toHaveAttribute('class', 'custom-link-class');
    expect(link).toHaveAttribute('aria-label', 'Custom Link');
  });

  it('renders a single <a> and navigates via React Router when Link wraps an anchor child', async () => {
    const user = userEvent.setup();
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    const { result } = renderHook(() => useRHHCConfig(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });

    const LinkComponent = result.current.components?.Link;
    expect(LinkComponent).toBeDefined();
    const ResolvedLinkComponent = LinkComponent!;

    const { container } = render(
      <MemoryRouter initialEntries={['/fi']}>
        <LocationDisplay />
        <ResolvedLinkComponent href="/fi/pages/tietoa">
          <a className="LinkBase-x" href="/fi/pages/tietoa">
            Tietoa meistä
          </a>
        </ResolvedLinkComponent>
      </MemoryRouter>
    );

    const links = container.querySelectorAll('a');
    expect(links).toHaveLength(1);
    expect(container.querySelector('a a')).toBeNull();
    expect(links[0]).toHaveClass('LinkBase-x');
    expect(links[0]).toHaveAttribute('href', '/fi/pages/tietoa');

    await user.click(links[0]);
    expect(screen.getByTestId('current-path')).toHaveTextContent(
      '/fi/pages/tietoa'
    );

    const nestingErrors = consoleErrorSpy.mock.calls.filter((args) =>
      args.some(
        (arg) =>
          typeof arg === 'string' && arg.includes('cannot be a descendant')
      )
    );
    expect(nestingErrors).toHaveLength(0);
    consoleErrorSpy.mockRestore();
  });

  it('respects child onClick preventDefault in Link', async () => {
    const user = userEvent.setup();
    const { result } = renderHook(() => useRHHCConfig(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });
    const LinkComponent = result.current.components!.Link!;

    const childOnClick = vi.fn((e: React.MouseEvent<HTMLAnchorElement>) =>
      e.preventDefault()
    );

    render(
      <MemoryRouter initialEntries={['/fi']}>
        <LocationDisplay />
        <LinkComponent href="/fi/pages/tietoa">
          <a href="/fi/pages/tietoa" onClick={childOnClick}>
            Tietoa meistä
          </a>
        </LinkComponent>
      </MemoryRouter>
    );

    await user.click(screen.getByRole('link', { name: 'Tietoa meistä' }));
    expect(childOnClick).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('current-path')).toHaveTextContent('/fi');
  });

  it('leaves external, mailto, target="_blank", openInNewTab, and outside-router Link children untouched', () => {
    const { result } = renderHook(() => useRHHCConfig(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });
    const LinkComponent = result.current.components!.Link!;

    const { rerender } = render(
      <MemoryRouter>
        <LinkComponent href="https://example.com">
          <a href="https://example.com">Ulkoinen</a>
        </LinkComponent>
      </MemoryRouter>
    );
    expect(screen.getByRole('link', { name: 'Ulkoinen' })).toHaveAttribute(
      'href',
      'https://example.com'
    );

    rerender(
      <MemoryRouter>
        <LinkComponent href="mailto:test@example.com">
          <a href="mailto:test@example.com">Sähköposti</a>
        </LinkComponent>
      </MemoryRouter>
    );
    expect(screen.getByRole('link', { name: 'Sähköposti' })).toHaveAttribute(
      'href',
      'mailto:test@example.com'
    );

    rerender(
      <MemoryRouter>
        <LinkComponent href="/fi/pages/tietoa">
          <a href="/fi/pages/tietoa" target="_blank" rel="noopener noreferrer">
            Uusi välilehti
          </a>
        </LinkComponent>
      </MemoryRouter>
    );
    expect(
      screen.getByRole('link', { name: 'Uusi välilehti' })
    ).toHaveAttribute('target', '_blank');

    rerender(
      <MemoryRouter>
        <LinkComponent href="/fi/pages/tietoa">
          {/* Simulating RHHC LinkBase's openInNewTab prop */}
          <a
            href="/fi/pages/tietoa"
            // @ts-expect-error openInNewTab is a LinkBase prop
            openInNewTab
          >
            LinkBase uusi välilehti
          </a>
        </LinkComponent>
      </MemoryRouter>
    );
    expect(
      screen.getByRole('link', { name: 'LinkBase uusi välilehti' })
    ).toHaveAttribute('href', '/fi/pages/tietoa');

    // Outside Router context
    render(
      <LinkComponent href="/fi/pages/tietoa">
        <a href="/fi/pages/tietoa">Ilman reititintä</a>
      </LinkComponent>
    );
    expect(
      screen.getByRole('link', { name: 'Ilman reititintä' })
    ).toHaveAttribute('href', '/fi/pages/tietoa');
  });

  it('falls back to routed Link when Link receives plain text children', () => {
    const { result } = renderHook(() => useRHHCConfig(), {
      wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
    });
    const LinkComponent = result.current.components!.Link!;

    render(
      <MemoryRouter>
        <LinkComponent href="/fi/articles/artikkeli">Lue artikkeli</LinkComponent>
      </MemoryRouter>
    );

    const link = screen.getByRole('link', { name: 'Lue artikkeli' });
    expect(link).toHaveAttribute('href', '/fi/articles/artikkeli');
  });
});
