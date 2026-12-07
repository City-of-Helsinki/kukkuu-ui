import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { ConfigProvider } from '@city-of-helsinki/react-helsinki-headless-cms';

import { customRender as render } from '../../../../common/test/customRender';
import useRHHCConfig from '../../../../hooks/useRHHCConfig';
import HomeCmsContent from '../HomeCmsContent';

const WithAppRHHCConfig: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <ConfigProvider config={useRHHCConfig()}>{children}</ConfigProvider>;

describe('<HomeCmsContent />', () => {
  it('renders nothing when content is undefined or empty whitespace', () => {
    const { container: emptyContainer } = render(
      <HomeCmsContent content="" />
    );
    expect(emptyContainer).toBeEmptyDOMElement();

    const { container: whitespaceContainer } = render(
      <HomeCmsContent content="   " />
    );
    expect(whitespaceContainer).toBeEmptyDOMElement();

    const { container: nullContainer } = render(
      <HomeCmsContent content={null} />
    );
    expect(nullContainer).toBeEmptyDOMElement();
  });

  it('renders skeleton placeholder while isLoading is true', () => {
    render(<HomeCmsContent content="<p>Teksti</p>" isLoading={true} />);

    expect(screen.getByTestId('home-cms-content')).toHaveAttribute(
      'aria-busy',
      'true'
    );
    expect(
      screen.getByTestId('home-cms-content-skeleton')
    ).toBeInTheDocument();
    expect(screen.queryByText('Teksti')).not.toBeInTheDocument();
  });

  it('renders CMS content via HtmlToReact without an empty h1 when content is provided', () => {
    const htmlContent = `
      <h2>Tietoa palvelusta</h2>
      <p>Kulttuurin kummilapset kutsuu lapset taiteen ja kulttuurin pariin.</p>
    `;

    const { container } = render(<HomeCmsContent content={htmlContent} />);

    expect(screen.getByTestId('home-cms-content')).toBeInTheDocument();
    expect(container.querySelector('h1')).toBeNull();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Tietoa palvelusta' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Kulttuurin kummilapset kutsuu lapset taiteen ja kulttuurin pariin.'
      )
    ).toBeInTheDocument();
    expect(
      screen.queryByTestId('home-cms-content-skeleton')
    ).not.toBeInTheDocument();
  });

  it('renders a single <a> element for internal CMS links without nesting errors', () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    const htmlContent = `
      <p><a href="/fi/ohjeita-ja-ukk">Ohjeet ja usein kysyttyä</a></p>
    `;

    const { container } = render(
      <WithAppRHHCConfig>
        <HomeCmsContent content={htmlContent} />
      </WithAppRHHCConfig>
    );

    expect(container.querySelectorAll('a')).toHaveLength(1);
    expect(container.querySelector('a a')).toBeNull();

    const nestingErrors = consoleErrorSpy.mock.calls.filter((args) =>
      args.some(
        (arg) =>
          typeof arg === 'string' && arg.includes('cannot be a descendant')
      )
    );
    expect(nestingErrors).toHaveLength(0);

    consoleErrorSpy.mockRestore();
  });
});
