import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@apollo/client';
import { toast } from 'react-toastify';
import { useLocation, useNavigate, useSearchParams } from 'react-router';
import { Notification, useOidcClient } from 'hds-react';

import {
  MyCommunicationSubscriptionsDocument,
  MyCommunicationSubscriptionsQuery,
} from '../../api/generatedTypes/graphql';
import SimpleFormPageLayout from '../../app/layout/SimpleFormPageLayout';
import ManageSubscriptionsForm from './ManageSubscriptionsForm';
import LoadingSpinner from '../../../common/components/spinner/LoadingSpinner';

const ManageSubscriptions = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const authToken = searchParams.get('authToken');
  const { isAuthenticated } = useOidcClient();
  const isLoggedIn = isAuthenticated();
  const {
    data: subscriptionsData,
    loading,
    error,
  } = useQuery<MyCommunicationSubscriptionsQuery>(
    MyCommunicationSubscriptionsDocument,
    { variables: { authToken } }
  );

  useEffect(() => {
    if (!error) return;

    // Navigate to unauthorized ("the login") view
    // if not an auth token was used while the user was not logged in.
    if (!isLoggedIn) {
      toast.error(t('subscriptions.manage.form.query.authTokenErrorMessage'), {
        toastId: 'MyCommunicationSubscriptionsQuery',
        delay: 0,
        // close automatically if an auth token has been used.
        autoClose: 5000,
      });
      navigate(`/unauthorized?next=${location.pathname}`);
    } else {
      toast.error(
        t('subscriptions.manage.form.query.authenticatedErrorMessage'),
        {
          toastId: 'MyCommunicationSubscriptionsQuery',
          delay: 3000,
          // don't close if the user is authenticated.
          autoClose: false,
        }
      );
    }
  }, [error, isLoggedIn, location.pathname, navigate, t]);

  const { firstName, hasAcceptedCommunication } =
    subscriptionsData?.myCommunicationSubscriptions ?? {
      firstName: undefined,
      hasAcceptedCommunication: true,
    };

  const initialValues = {
    hasAcceptedCommunication,
    authToken,
  };

  return (
    <SimpleFormPageLayout
      title={t('subscriptions.manage.title')}
      description={t('subscriptions.manage.description', {
        firstName,
      })}
      form={
        error && isLoggedIn ? (
          <div role="alert">
            <Notification
              type="error"
              notificationAriaLabel={t(
                'consent.texts.ui.notificationAriaLabel'
              )}
            >
              {t('subscriptions.manage.form.query.authenticatedErrorMessage')}
            </Notification>
          </div>
        ) : (
          <LoadingSpinner isLoading={loading || !subscriptionsData}>
            <ManageSubscriptionsForm initialValues={initialValues} />
          </LoadingSpinner>
        )
      }
    />
  );
};

export default ManageSubscriptions;
