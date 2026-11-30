import { FunctionComponent, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';

import styles from './ApplicationError.module.scss';
import Container from '../layout/Container';
import Icon from '../../../common/components/icon/Icon';
import useGetPathname from '../../../common/route/utils/useGetPathname';
import { getCurrentLanguage } from '../../../common/translation/TranslationUtils';
import { publicSvgIconPaths } from '../../../public_files';

const ApplicationError: FunctionComponent = () => {
  const { t, i18n } = useTranslation();
  const getPathname = useGetPathname();

  useEffect(() => {
    document.title = `${t('applicationError.title')} - ${t('appName')}`;
    document.documentElement.lang = getCurrentLanguage(i18n);
  }, [t, i18n]);

  return (
    <main>
      <Container>
        <div className={styles.applicationError}>
          <h1>{t('applicationError.title')}</h1>
          <Icon src={publicSvgIconPaths['adultFace']} className={styles.icon} />
          <p>{t('applicationError.text')}</p>

          <Link className={styles.returnLink} to={getPathname('/')}>
            {t('applicationError.return.text')}
          </Link>
        </div>
      </Container>
    </main>
  );
};

export default ApplicationError;
