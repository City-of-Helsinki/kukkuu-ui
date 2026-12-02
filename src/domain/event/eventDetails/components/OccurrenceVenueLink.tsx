import React from 'react';
import { useTranslation } from 'react-i18next';
import { IconLocation, IconSize } from 'hds-react';
import classNames from 'classnames';

import { OccurrenceLocationTooltip } from './OccurrenceLocationTooltip';
import styles from './occurrenceVenueLink.module.scss';

export type OccurrenceVenue = {
  id?: string;
  name?: string | null;
  address?: string | null;
  description?: string | null;
  accessibilityInfo?: string | null;
  arrivalInstructions?: string | null;
  wcAndFacilities?: string | null;
  wwwUrl?: string | null;
};

export type OccurrenceVenueLinkProps = {
  venue?: OccurrenceVenue | null;
  onVenueInfoClick?: (venue: OccurrenceVenue) => void;
  showLocationTooltip?: boolean;
  interactive?: boolean;
  className?: string;
};

/**
 * Renders venue name as an interactive link opening the venue dialog,
 * accompanied by an address location tooltip pin when an address exists.
 * When `interactive` is false (e.g. past occurrences), renders non-interactive text.
 */
export const OccurrenceVenueLink: React.FC<OccurrenceVenueLinkProps> = ({
  venue,
  onVenueInfoClick,
  showLocationTooltip = true,
  interactive = true,
  className,
}) => {
  const { t } = useTranslation();
  const venueName = venue?.name?.trim();

  if (!venueName) {
    return <span>–</span>;
  }

  if (!interactive) {
    return (
      <div className={classNames(styles.venueWrapper, className)}>
        <span className={styles.venueText}>{venueName}</span>
        {showLocationTooltip && venue?.address?.trim() && (
          <IconLocation size={IconSize.Small} aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <div className={classNames(styles.venueWrapper, className)}>
      <button
        type="button"
        className={styles.venueLink}
        aria-haspopup="dialog"
        aria-label={t('event.occurrencesTable.venueInfoAriaLabel', {
          venue: venueName,
        })}
        onClick={() => {
          if (venue) {
            onVenueInfoClick?.(venue);
          }
        }}
      >
        {venueName}
      </button>

      {showLocationTooltip && (
        <OccurrenceLocationTooltip address={venue?.address} />
      )}
    </div>
  );
};

export default OccurrenceVenueLink;
