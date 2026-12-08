import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';

import styles from './loadingSpinner.module.scss';

const LoadingSpinner: FunctionComponent<{
  isLoading: boolean;
  children?: React.ReactNode;
}> = ({ isLoading, children }) => {
  const { t } = useTranslation();

  return (
    <>
      {isLoading ? (
        <div className={styles.spinnerWrapper}>
          <div className={styles.spinner} aria-hidden="true" />
          <output className="visually-hidden" aria-label={t('common.loading')}>
            {t('common.loading')}
          </output>
        </div>
      ) : (
        children
      )}
    </>
  );
};

export default LoadingSpinner;
