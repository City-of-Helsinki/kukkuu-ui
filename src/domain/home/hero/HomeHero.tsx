import { useTranslation } from 'react-i18next';
import {
  ButtonPresetTheme,
  IconAlertCircle,
  useOidcClient,
  IconSize,
  Koros,
} from 'hds-react';
import { ContentContainer } from '@city-of-helsinki/react-helsinki-headless-cms';

import Button from '../../../common/components/button/Button';
import LinkButton from '../../../common/components/button/LinkButton';
import useGetPathname from '../../../common/route/utils/useGetPathname';
import Config from '../../config';
import {
  SkeletonLoader,
  SkeletonText,
  HeroImageSkeleton,
} from '../../../common/components/skeleton/CmsSkeleton';
import styles from './hero.module.scss';

export type HomeHeroImage = {
  url?: string | null;
  altText?: string | null;
  photographerName?: string | null;
};

export type HomeHeroProps = {
  userHasProfile: boolean;
  userIsAuthenticated: boolean;
  scrollToForm: () => void;
  title?: string;
  description?: string;
  image?: HomeHeroImage;
  isLoading?: boolean;
};

const HomeHero = ({
  userHasProfile,
  scrollToForm,
  userIsAuthenticated,
  title,
  description,
  image,
  isLoading = false,
}: HomeHeroProps) => {
  const { t } = useTranslation();
  const getPathname = useGetPathname();
  const { login } = useOidcClient();

  const heroTitle = title || t('appName');
  const heroDescription =
    description !== undefined
      ? description
      : t('homePage.hero.descriptionText');
  const imageUrl = image?.url || '/images/Culture_kids@2x.jpg';
  const imageAlt = image?.altText || '';
  const photographerName = image?.photographerName;

  return (
    <section
      className={styles.heroWrapper}
      aria-busy={isLoading ? 'true' : undefined}
    >
      <div className={styles.heroTopSection}>
        <ContentContainer className={styles.heroContainer}>
          <div className={styles.hero}>
            <SkeletonLoader
              isLoading={isLoading}
              skeleton={
                <SkeletonText
                  titleHeight="2.5rem"
                  titleWidth="60%"
                  titleStyle={{
                    margin:
                      'var(--spacing-layout-l, 32px) 0 var(--spacing-m, 16px)',
                  }}
                  lines={2}
                  lineWidths={['90%', '75%']}
                />
              }
              as={null}
            >
              <h1>{heroTitle}</h1>
              {heroDescription && (
                <p className={styles.bodyXl}>{heroDescription}</p>
              )}
            </SkeletonLoader>
            {Config.featureFlagShowCoronaInfo && (
              <>
                <IconAlertCircle size={IconSize.Large} />
                <p className={styles.notice}>{t('home.coronaNotice')}</p>
              </>
            )}
            <div className={styles.buttonGroup}>
              {!userHasProfile && (
                <Button
                  theme={ButtonPresetTheme.Black}
                  className={styles.registerButton}
                  onClick={scrollToForm}
                >
                  {t('homePage.hero.buttonText')}
                </Button>
              )}
              {
                // If the user is not authenticated, they can't access the
                // the profile page, so only show this link when there's
                // a profile, and the user is authenticated.
              }
              {userHasProfile && userIsAuthenticated && (
                <LinkButton
                  to={getPathname('/profile')}
                  variant="primary"
                  theme={ButtonPresetTheme.Black}
                >
                  {t('common.profile.goToProfile.buttonText')}
                </LinkButton>
              )}
              {!userIsAuthenticated && (
                <Button
                  theme={ButtonPresetTheme.Black}
                  variant="secondary"
                  onClick={() => login()}
                >
                  {t('authentication.login.text')}
                </Button>
              )}
            </div>
          </div>
        </ContentContainer>
        <Koros
          type="basic"
          flipVertical
          className={styles.heroKoros}
          style={{ fill: 'var(--color-summer)' }}
        />
      </div>
      <div className={styles.heroImageContainer}>
        <SkeletonLoader
          isLoading={isLoading}
          skeleton={<HeroImageSkeleton />}
          as={null}
        >
          <div className={styles.heroImageWrapper}>
            <img
              src={imageUrl}
              alt={imageAlt}
              fetchPriority="high"
              className={styles.heroImage}
            />
            {photographerName && (
              <div className={styles.photographerCredit}>
                {t('cms.image.photographer', {
                  photographer: photographerName,
                  defaultValue: `Photo: ${photographerName}`,
                })}
              </div>
            )}
          </div>
        </SkeletonLoader>
      </div>
    </section>
  );
};

export default HomeHero;
