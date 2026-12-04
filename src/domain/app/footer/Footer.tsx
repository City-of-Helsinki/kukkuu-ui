import { FunctionComponent, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MenuItem } from '@city-of-helsinki/react-helsinki-headless-cms';
import { useMenuQuery } from '@city-of-helsinki/react-helsinki-headless-cms/apollo';
import {
  Logo,
  Footer as HDSFooter,
  logoSvDark,
  logoFiDark,
  LogoSize,
} from 'hds-react';

import styles from './footer.module.scss';
import { getCurrentLanguage } from '../../../common/translation/TranslationUtils';
import { RESET_FOCUS_ID } from '../../../common/components/resetFocus/constants';
import Link from '../../../common/components/link/Link';
import { isInternalHref } from '../../../common/route/utils/isInternalHref';
import { FooterPillSkeleton } from '../../../common/components/skeleton/CmsSkeleton';
import { useCmsLoadingState } from '../../../hooks/useCmsLoadingState';
import AppConfig from '../AppConfig';
import headlessCmsClient from '../../headlessCms/client';
import {
  prefetchCmsMenuItems,
  scheduleIdle,
} from '../navigation/navigationUtils';
import CimodeToggle from './CimodeToggle';

type ValidMenuItem = {
  id: MenuItem['id'];
  label: NonNullable<MenuItem['label']>;
  path: NonNullable<MenuItem['path']>;
};

const isValidMenuItem = (menuItem: MenuItem): menuItem is ValidMenuItem =>
  !!menuItem.label && !!menuItem.path;

const Footer: FunctionComponent = () => {
  const { t, i18n } = useTranslation();
  const currentLocale = getCurrentLanguage(i18n);

  // override Footer component default behaviour which focuses skip-link
  const handleBackToTop = () => {
    globalThis.window?.scrollTo({ top: 0 });
    document.querySelector<HTMLDivElement>(`#${RESET_FOCUS_ID}`)?.focus();
  };

  const footerMenuQuery = useMenuQuery({
    variables: {
      id: AppConfig.cmsFooterMenuNames[currentLocale],
      menuIdentifiersOnly: true,
    },
  });
  const { isInitialLoading: isFooterLoading } =
    useCmsLoadingState(footerMenuQuery);
  const footerLinks =
    footerMenuQuery.data?.menu?.menuItems?.nodes?.filter(isValidMenuItem) ?? [];

  const footerMenuItems = footerMenuQuery.data?.menu?.menuItems?.nodes;
  useEffect(() => {
    if (!footerMenuItems || footerMenuItems.length === 0) {
      return;
    }

    return scheduleIdle(() => {
      prefetchCmsMenuItems(footerMenuItems, i18n.language, headlessCmsClient);
    });
  }, [footerMenuItems, i18n.language]);

  return (
    <HDSFooter title={t('appName')} theme="dark" className={styles.footer}>
      <HDSFooter.Base
        copyrightHolder={t('common.cityOfHelsinki')}
        logo={
          <Logo
            src={currentLocale === 'sv' ? logoSvDark : logoFiDark}
            size={LogoSize.Medium}
            alt={t('common.cityOfHelsinki')}
          />
        }
        backToTopLabel={t('footer.backToTop')}
        onBackToTopClick={handleBackToTop}
      >
        {/* HDS Footer.Base adds a separator per direct child, so links must be
            direct (flat) children rather than nested inside a wrapper. */}
        {isFooterLoading ? (
          <div
            className={styles.footerSkeletonWrapper}
            aria-busy="true"
            data-testid="footer-skeleton-wrapper"
          >
            <FooterPillSkeleton width="6rem" />
            <FooterPillSkeleton width="8rem" />
            <FooterPillSkeleton width="7rem" />
          </div>
        ) : (
          footerLinks.map((footerLink) => (
            <HDSFooter.Link
              key={footerLink.id}
              href={footerLink.path}
              label={footerLink.label}
              {...(isInternalHref(footerLink.path) && { as: Link })}
            />
          ))
        )}
        {AppConfig.translationToolEnabled && (
          <HDSFooter.Link as={CimodeToggle} />
        )}
      </HDSFooter.Base>
    </HDSFooter>
  );
};

export default Footer;
