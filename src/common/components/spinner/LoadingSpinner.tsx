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
        <div
          className={styles.spinnerWrapper}
          role="status"
          aria-label={t('common.loading')}
        >
          <div className={styles.spinner} />
        </div>
      ) : (
        children
      )}
    </>
  );
};

export default LoadingSpinner;
