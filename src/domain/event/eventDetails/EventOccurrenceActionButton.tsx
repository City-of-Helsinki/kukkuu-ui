import React from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonPresetTheme } from 'hds-react';

import Button from '../../../common/components/button/Button';
import LinkButton from '../../../common/components/button/LinkButton';
import useGetPathname from '../../../common/route/utils/useGetPathname';
import { DEFAULT_TIME_FORMAT } from '../../../common/time/TimeConstants';
import {
  formatOccurrenceDateLong,
  isOccurrenceStarted,
} from '../../../common/time/occurrenceTime';
import { formatTime, newDate } from '../../../common/time/utils';
import { TicketSystem } from '../../api/generatedTypes/graphql';
import { externalTicketSystems } from '../constants/ExternalTicketSystemConstants';
import { isOccurrenceFull } from '../EventUtils';
import type {
  EventOccurrencesTableEvent,
  EventOccurrencesTableOccurrence,
} from './EventOccurrencesTable';

export type ShowEnrolmentButtonProps = {
  onShow?: () => void;
  dateTime?: string;
  fullWidth?: boolean;
  className?: string;
};

export const ShowEnrolmentButton: React.FC<ShowEnrolmentButtonProps> = ({
  onShow,
  dateTime,
  fullWidth,
  className,
}) => {
  const { t } = useTranslation();
  return (
    <Button
      variant="secondary"
      theme={ButtonPresetTheme.Black}
      fullWidth={fullWidth}
      onClick={onShow}
      className={className}
      aria-haspopup="dialog"
      aria-label={
        dateTime
          ? t('event.occurrencesTable.showEnrolmentButtonAriaLabel', {
              dateTime,
            })
          : undefined
      }
    >
      {t('event.occurrencesTable.showEnrolmentButton')}
    </Button>
  );
};

export type CancelEnrolmentButtonProps = {
  onCancel?: () => void;
  dateTime?: string;
  fullWidth?: boolean;
  className?: string;
};

export const CancelEnrolmentButton: React.FC<CancelEnrolmentButtonProps> = ({
  onCancel,
  dateTime,
  fullWidth,
  className,
}) => (
  <ShowEnrolmentButton
    onShow={onCancel}
    dateTime={dateTime}
    fullWidth={fullWidth}
    className={className}
  />
);

export type AlreadyEnrolledOtherButtonProps = {
  dateTime?: string;
  fullWidth?: boolean;
  className?: string;
};

export const AlreadyEnrolledOtherButton: React.FC<
  AlreadyEnrolledOtherButtonProps
> = ({ dateTime, fullWidth, className }) => {
  const { t } = useTranslation();
  const titleLabel = t('event.occurrencesTable.alreadyEnrolledOther');
  const ariaLabel = dateTime
    ? t('event.occurrencesTable.alreadyEnrolledOtherAriaLabel', { dateTime })
    : t('event.occurrencesTable.alreadyEnrolledOtherAriaLabelNoDate');
  return (
    <Button
      variant="primary"
      theme={ButtonPresetTheme.Black}
      disabled
      fullWidth={fullWidth}
      className={className}
      aria-label={ariaLabel}
      title={titleLabel}
    >
      {t('event.occurrencesTable.enrolButton')}
    </Button>
  );
};

export type CannotEnrolButtonProps = {
  fullWidth?: boolean;
  className?: string;
};

export const CannotEnrolButton: React.FC<CannotEnrolButtonProps> = ({
  fullWidth,
  className,
}) => {
  const { t } = useTranslation();
  return (
    <Button
      variant="primary"
      theme={ButtonPresetTheme.Black}
      disabled
      fullWidth={fullWidth}
      className={className}
    >
      {t('event.occurrencesTable.enrolButton')}
    </Button>
  );
};

export type ExternalTicketLinkButtonProps = {
  to: string;
  dateTime?: string;
  fullWidth?: boolean;
  className?: string;
};

export const ExternalTicketLinkButton: React.FC<
  ExternalTicketLinkButtonProps
> = ({ to, dateTime, fullWidth, className }) => {
  const { t } = useTranslation();
  return (
    <LinkButton
      to={to}
      variant="primary"
      theme={ButtonPresetTheme.Black}
      fullWidth={fullWidth}
      className={className}
      aria-label={
        dateTime
          ? t('event.occurrencesTable.enrolExternalButtonAriaLabel', {
              dateTime,
            })
          : undefined
      }
    >
      {t('event.occurrencesTable.enrolButton')}
    </LinkButton>
  );
};

export type EnrolButtonProps = {
  onEnrol: () => void;
  dateTime?: string;
  fullWidth?: boolean;
  className?: string;
};

export const EnrolButton: React.FC<EnrolButtonProps> = ({
  onEnrol,
  dateTime,
  fullWidth,
  className,
}) => {
  const { t } = useTranslation();
  return (
    <Button
      variant="primary"
      theme={ButtonPresetTheme.Black}
      fullWidth={fullWidth}
      onClick={onEnrol}
      className={className}
      aria-haspopup="dialog"
      aria-label={
        dateTime
          ? t('event.occurrencesTable.enrolButtonAriaLabel', { dateTime })
          : undefined
      }
    >
      {t('event.occurrencesTable.enrolButton')}
    </Button>
  );
};

export type UnsubscribeNotificationButtonProps = {
  onUnsubscribe: () => void;
  dateTime?: string;
  fullWidth?: boolean;
  className?: string;
};

export const UnsubscribeNotificationButton: React.FC<
  UnsubscribeNotificationButtonProps
> = ({ onUnsubscribe, dateTime, fullWidth, className }) => {
  const { t } = useTranslation();
  return (
    <Button
      variant="secondary"
      theme={ButtonPresetTheme.Black}
      fullWidth={fullWidth}
      onClick={onUnsubscribe}
      className={className}
      aria-label={
        dateTime
          ? t(
              'event.occurrencesTable.cancelNotificationSubscriptionAriaLabel',
              { dateTime }
            )
          : undefined
      }
    >
      {t('event.occurrencesTable.cancelNotificationSubscription')}
    </Button>
  );
};

export type SubscribeNotificationButtonProps = {
  onSubscribe: () => void;
  dateTime?: string;
  fullWidth?: boolean;
  className?: string;
};

export const SubscribeNotificationButton: React.FC<
  SubscribeNotificationButtonProps
> = ({ onSubscribe, dateTime, fullWidth, className }) => {
  const { t } = useTranslation();
  return (
    <Button
      variant="secondary"
      theme={ButtonPresetTheme.Black}
      fullWidth={fullWidth}
      onClick={onSubscribe}
      className={className}
      aria-haspopup="dialog"
      aria-label={
        dateTime
          ? t('event.occurrencesTable.subscribeNotificationButtonAriaLabel', {
              dateTime,
            })
          : undefined
      }
    >
      {t('event.occurrencesTable.subscribeNotificationButton')}
    </Button>
  );
};

/**
 * Props for {@link EventOccurrenceActionButton}.
 */
export type EventOccurrenceActionButtonProps = {
  occurrence: EventOccurrencesTableOccurrence;
  event: EventOccurrencesTableEvent;
  childId: string;
  enrolledOccurrenceId?: string | null;
  now?: Date | number;
  onEnrol: (occurrence: EventOccurrencesTableOccurrence) => void;
  onCancelEnrolment?: (occurrence: EventOccurrencesTableOccurrence) => void;
  onShowEnrolment?: (occurrence: EventOccurrencesTableOccurrence) => void;
  onSubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  onUnsubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  fullWidth?: boolean;
  className?: string;
};

export type EventOccurrenceActionButtonComponent = React.FC<
  EventOccurrenceActionButtonProps
> & {
  Cancel: typeof CancelEnrolmentButton;
  ShowEnrolment: typeof ShowEnrolmentButton;
  AlreadyEnrolledOther: typeof AlreadyEnrolledOtherButton;
  CannotEnrol: typeof CannotEnrolButton;
  External: typeof ExternalTicketLinkButton;
  Enrol: typeof EnrolButton;
  Unsubscribe: typeof UnsubscribeNotificationButton;
  Subscribe: typeof SubscribeNotificationButton;
};

/**
 * Renders the primary registration, cancellation, subscription, or external ticket action button
 * for an occurrence based on capacity and enrollment state.
 */
export const EventOccurrenceActionButton: EventOccurrenceActionButtonComponent = ({
  occurrence,
  event,
  childId,
  enrolledOccurrenceId,
  now,
  onEnrol,
  onCancelEnrolment,
  onShowEnrolment,
  onSubscribe,
  onUnsubscribe,
  fullWidth,
  className,
}) => {
  const { t, i18n } = useTranslation();
  const getPathname = useGetPathname();

  const occDate = occurrence.time ? newDate(occurrence.time) : null;
  const formattedDateTime =
    occDate && !Number.isNaN(occDate.getTime())
      ? `${formatOccurrenceDateLong(occurrence.time, i18n.language)} ${t(
          'common.dateTimeSeparator'
        )} ${formatTime(occDate, DEFAULT_TIME_FORMAT)}`
      : undefined;

  const isFull = isOccurrenceFull(occurrence.remainingCapacity);
  const hasSpots = !isFull;
  const ticketSystemType =
    event.ticketSystem?.type ?? occurrence.ticketSystem?.type;
  const isExternal = externalTicketSystems.includes(
    ticketSystemType as TicketSystem
  );
  const isSubscribed = Boolean(
    occurrence.childHasFreeSpotNotificationSubscription
  );
  const isEnrolledInThisOcc = enrolledOccurrenceId === occurrence.id;
  const isEnrolledInOtherOcc = Boolean(
    enrolledOccurrenceId && enrolledOccurrenceId !== occurrence.id
  );
  const canEnroll = event.enrolmentDeniedReason === null;
  const redirectUrl = getPathname(
    `/profile/child/${childId}/event/${event.id}/redirect`
  );

  if (isEnrolledInThisOcc) {
    const handleShowEnrolment = onShowEnrolment ?? onCancelEnrolment;
    return (
      <ShowEnrolmentButton
        onShow={() => handleShowEnrolment?.(occurrence)}
        dateTime={formattedDateTime}
        fullWidth={fullWidth}
        className={className}
      />
    );
  }

  if (isEnrolledInOtherOcc) {
    return (
      <AlreadyEnrolledOtherButton
        dateTime={formattedDateTime}
        fullWidth={fullWidth}
        className={className}
      />
    );
  }

  if (!canEnroll || isOccurrenceStarted(occurrence.time, now)) {
    return <CannotEnrolButton fullWidth={fullWidth} className={className} />;
  }

  if (isExternal) {
    return (
      <ExternalTicketLinkButton
        to={redirectUrl}
        dateTime={formattedDateTime}
        fullWidth={fullWidth}
        className={className}
      />
    );
  }

  if (hasSpots) {
    return (
      <EnrolButton
        onEnrol={() => onEnrol(occurrence)}
        dateTime={formattedDateTime}
        fullWidth={fullWidth}
        className={className}
      />
    );
  }

  if (isSubscribed) {
    return (
      <UnsubscribeNotificationButton
        onUnsubscribe={() => onUnsubscribe(occurrence)}
        dateTime={formattedDateTime}
        fullWidth={fullWidth}
        className={className}
      />
    );
  }

  return (
    <SubscribeNotificationButton
      onSubscribe={() => onSubscribe(occurrence)}
      dateTime={formattedDateTime}
      fullWidth={fullWidth}
      className={className}
    />
  );
};

EventOccurrenceActionButton.Cancel = CancelEnrolmentButton;
EventOccurrenceActionButton.ShowEnrolment = ShowEnrolmentButton;
EventOccurrenceActionButton.AlreadyEnrolledOther = AlreadyEnrolledOtherButton;
EventOccurrenceActionButton.CannotEnrol = CannotEnrolButton;
EventOccurrenceActionButton.External = ExternalTicketLinkButton;
EventOccurrenceActionButton.Enrol = EnrolButton;
EventOccurrenceActionButton.Unsubscribe = UnsubscribeNotificationButton;
EventOccurrenceActionButton.Subscribe = SubscribeNotificationButton;

export default EventOccurrenceActionButton;
