import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonPresetTheme } from 'hds-react';

import styles from './notEligible.module.scss';
import Icon from '../../../common/components/icon/Icon';
import PageWrapper from '../../app/layout/PageWrapper';
import AnchorButton from '../../../common/components/button/AnchorButton';
import { publicSvgIconPaths } from '../../../public_files';

const NotEligible: FunctionComponent = () => {
  const { t } = useTranslation();
  return (
    <PageWrapper>
      <div>
        <div className={styles.notEligible}>
          <h1 className="visually-hidden">
            {t('registration.notEligible.title')}
          </h1>
          <Icon
            className={styles.notEligibleFace}
            src={publicSvgIconPaths['adultFace']}
          />
          <p>{t('registration.notEligible.text')}</p>
          <AnchorButton
            href={t('registration.notEligible.otherOptionsLink')}
            openInNewTab
            rel="noopener noreferrer"
            variant="primary"
            theme={ButtonPresetTheme.Black}
            className={styles.goBackButton}
          >
            {t('registration.notEligible.buttonText')}
          </AnchorButton>
        </div>
      </div>
    </PageWrapper>
  );
};

export default NotEligible;
