import * as React from 'react';
import { MockedResponse } from '@apollo/client/testing';
import { vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PageDocument } from '@city-of-helsinki/react-helsinki-headless-cms/apollo';

import Footer from '../Footer';
import { customRender as render } from '../../../../common/test/customRender';
import {
  footerMenuMock,
  prefetchableFooterMenuMock,
} from '../__mocks__/footerMenuMock';
import { languagesMock } from '../__mocks__/languagesMock';
import AppConfig from '../../AppConfig';
import headlessCmsClient from '../../../headlessCms/client';
import {
  isCimodeIndicatorRequested,
  setCimodeIndicatorRequested,
} from '../../../../common/translation/cimode/cimodeUtils';

vi.mock('hds-react', async () => {
  const actual = await vi.importActual('hds-react');

  const MockFooter = ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <footer className={className} role="contentinfo">
      {children}
    </footer>
  );

  const flattenChildren = (node: React.ReactNode): React.ReactNode[] => {
    if (Array.isArray(node)) {
      return node.flatMap(flattenChildren);
    }
    return node ? [node] : [];
  };

  const MockFooterBase = ({
    children,
    backToTopLabel,
    onBackToTopClick,
    copyrightHolder,
  }: {
    children: React.ReactNode;
    backToTopLabel?: string;
    onBackToTopClick?: () => void;
    copyrightHolder?: string;
  }) => (
    <div>
      <button type="button" onClick={onBackToTopClick}>
        {backToTopLabel}
      </button>
      <span>{copyrightHolder}</span>
      {/* Mimic HDS: one separator per direct child (arrays are flattened) */}
      {flattenChildren(children).map((child, index) => (
        <React.Fragment key={index}>
          <span data-testid="footer-separator" aria-hidden>
            |
          </span>
          {child}
        </React.Fragment>
      ))}
    </div>
  );

  const MockFooterLink = ({
    href,
    label,
    onClick,
    as: Component = 'a',
    ...props
  }: {
    href?: string;
    label: React.ReactNode;
    onClick?: () => void;
    as?: React.ElementType;
    [key: string]: unknown;
  }) => {
    if (typeof Component !== 'string') {
      return (
        <Component href={href} {...props}>
          {(props.children as React.ReactNode) ?? label}
        </Component>
      );
    }
    if (Component === 'button') {
      return (
        <button type="button" onClick={onClick} {...props}>
          {label}
        </button>
      );
    }
    if (Component === 'div') {
      return <div {...props}>{label}</div>;
    }
    return (
      <a href={href} onClick={onClick} {...props}>
        {label}
      </a>
    );
  };

  const MockLogo = ({ alt }: { alt?: string }) => <img alt={alt} />;

  MockFooter.Base = MockFooterBase;
  MockFooter.Link = MockFooterLink;

  return {
    ...actual,
    Footer: MockFooter,
    Logo: MockLogo,
    logoFi: 'mocked hds-react logoFi',
  };
});

const mocks: MockedResponse[] = [{ ...footerMenuMock }, { ...languagesMock }];

it('Footer matches snapshot', async () => {
  window.sessionStorage.clear();
  setCimodeIndicatorRequested(false);

  render(<Footer />, mocks);
  await screen.findByText('Saavutettavuusseloste');
  const footerElement = screen.getByRole('contentinfo');
  expect(footerElement).toMatchSnapshot();
});

it('renders a separator before each CMS footer link', async () => {
  const spy = vi
    .spyOn(AppConfig, 'translationToolEnabled', 'get')
    .mockReturnValue(false);

  render(<Footer />, mocks);
  await screen.findByText('Saavutettavuusseloste');

  // footerMenuMock contains two links
  expect(screen.getAllByTestId('footer-separator')).toHaveLength(2);
  spy.mockRestore();
});

it('toggles CIMODE indicator when clicking CIMODE button in footer', async () => {
  const user = userEvent.setup();
  window.sessionStorage.clear();
  setCimodeIndicatorRequested(false);

  render(<Footer />, mocks);
  await screen.findByText('Saavutettavuusseloste');
  const cimodeButton = screen.getByTestId('footer-cimode-button');
  expect(cimodeButton).toHaveTextContent('Käännöstyökalu');
  expect(cimodeButton).toHaveAttribute(
    'aria-label',
    'Käännöstyökalu, avaa työkalun ruudun oikeaan alakulmaan'
  );
  expect(cimodeButton).toHaveAttribute('aria-expanded', 'false');

  await user.click(cimodeButton);
  expect(isCimodeIndicatorRequested()).toBe(true);
  expect(cimodeButton).toHaveTextContent('Piilota käännöstyökalu');
  expect(cimodeButton).toHaveAttribute(
    'aria-label',
    'Piilota käännöstyökalu ruudun oikeasta alakulmasta'
  );
  expect(cimodeButton).toHaveAttribute('aria-expanded', 'true');

  await user.click(cimodeButton);
  expect(isCimodeIndicatorRequested()).toBe(false);
  expect(cimodeButton).toHaveTextContent('Käännöstyökalu');
  expect(cimodeButton).toHaveAttribute('aria-expanded', 'false');
});

it('does not render CIMODE button in footer when translationToolEnabled is false', async () => {
  vi.spyOn(AppConfig, 'translationToolEnabled', 'get').mockReturnValue(false);

  render(<Footer />, mocks);
  await screen.findByText('Saavutettavuusseloste');

  expect(screen.queryByTestId('footer-cimode-button')).not.toBeInTheDocument();
});

it('renders accessible skeleton pills while footer menu is loading', async () => {
  const delayedFooterMock = {
    ...footerMenuMock,
    delay: 500,
  };

  render(<Footer />, [delayedFooterMock, languagesMock]);

  const skeletonWrapper = screen.getByTestId('footer-skeleton-wrapper');
  expect(skeletonWrapper).toBeInTheDocument();
  expect(skeletonWrapper).toHaveAttribute('aria-busy', 'true');
  expect(screen.getAllByTestId('footer-pill-skeleton')).toHaveLength(3);
  expect(
    screen.queryByText('Saavutettavuusseloste')
  ).not.toBeInTheDocument();

  await screen.findByText('Saavutettavuusseloste');
  expect(
    screen.queryByTestId('footer-skeleton-wrapper')
  ).not.toBeInTheDocument();
});

it('triggers idle prefetching for CMS footer menu items when menu items load', async () => {
  const querySpy = vi.spyOn(headlessCmsClient, 'query').mockResolvedValue({
    data: { page: null },
  } as never);

  render(<Footer />, [prefetchableFooterMenuMock, languagesMock]);

  await screen.findByText('Käyttöehdot');

  await waitFor(() => {
    expect(querySpy).toHaveBeenCalledWith(
      expect.objectContaining({
        query: PageDocument,
        variables: { id: '/fi/pages/kayttoehdot' },
        fetchPolicy: 'cache-first',
      })
    );
  });

  querySpy.mockRestore();
});

it('skips prefetching for non-CMS footer menu paths', async () => {
  const querySpy = vi.spyOn(headlessCmsClient, 'query').mockResolvedValue({
    data: { page: null },
  } as never);

  render(<Footer />, mocks);

  await screen.findByText('Saavutettavuusseloste');
  await new Promise((resolve) => setTimeout(resolve, 100));

  expect(querySpy).not.toHaveBeenCalled();
  querySpy.mockRestore();
});
