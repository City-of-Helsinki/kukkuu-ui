import React from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonPresetTheme, Dialog } from 'hds-react';

import { useDialogFocusRestore } from '../../../common/accessibility/useDialogFocusRestore';
import Button from '../../../common/components/button/Button';
import Paragraph from '../../../common/components/paragraph/Paragraph';
import styles from './venueDetailsModal.module.scss';

export type VenueDetailsModalVenue = {
  id?: string;
  name?: string | null;
  address?: string | null;
  description?: string | null;
  accessibilityInfo?: string | null;
  arrivalInstructions?: string | null;
  wcAndFacilities?: string | null;
  wwwUrl?: string | null;
};

// ============================================================================
// Subcomponents for individual venue modal content sections
// ============================================================================

export type VenueAddressSectionProps = {
  address?: string | null;
};

export const VenueAddressSection: React.FC<VenueAddressSectionProps> = ({
  address,
}) => {
  if (!address) return null;
  return <p className={styles.venueAddress}>{address}</p>;
};

export type VenueDescriptionSectionProps = {
  description?: string | null;
};

export const VenueDescriptionSection: React.FC<
  VenueDescriptionSectionProps
> = ({ description }) => {
  if (!description) return null;
  return (
    <div className={styles.section}>
      <Paragraph text={description} />
    </div>
  );
};

export type VenueSectionHeadingLevel = 'h3' | 'h4';

export type VenueAccessibilitySectionProps = {
  accessibilityInfo?: string | null;
  headingLevel?: VenueSectionHeadingLevel;
};

export const VenueAccessibilitySection: React.FC<
  VenueAccessibilitySectionProps
> = ({ accessibilityInfo, headingLevel = 'h4' }) => {
  const { t } = useTranslation();
  if (!accessibilityInfo) return null;
  const Heading = headingLevel;
  return (
    <div className={styles.section}>
      <Heading className={styles.sectionTitle}>
        {t('event.venueModal.accessibility')}
      </Heading>
      <Paragraph text={accessibilityInfo} />
    </div>
  );
};

export type VenueArrivalInstructionsSectionProps = {
  arrivalInstructions?: string | null;
  headingLevel?: VenueSectionHeadingLevel;
};

export const VenueArrivalInstructionsSection: React.FC<
  VenueArrivalInstructionsSectionProps
> = ({ arrivalInstructions, headingLevel = 'h4' }) => {
  const { t } = useTranslation();
  if (!arrivalInstructions) return null;
  const Heading = headingLevel;
  return (
    <div className={styles.section}>
      <Heading className={styles.sectionTitle}>
        {t('event.venueModal.arrivalInstructions')}
      </Heading>
      <Paragraph text={arrivalInstructions} />
    </div>
  );
};

export type VenueWcAndFacilitiesSectionProps = {
  wcAndFacilities?: string | null;
  headingLevel?: VenueSectionHeadingLevel;
};

export const VenueWcAndFacilitiesSection: React.FC<
  VenueWcAndFacilitiesSectionProps
> = ({ wcAndFacilities, headingLevel = 'h4' }) => {
  const { t } = useTranslation();
  if (!wcAndFacilities) return null;
  const Heading = headingLevel;
  return (
    <div className={styles.section}>
      <Heading className={styles.sectionTitle}>
        {t('event.venueModal.wcAndFacilities')}
      </Heading>
      <Paragraph text={wcAndFacilities} />
    </div>
  );
};

// ============================================================================
// Main Modal Coordinator Component
// ============================================================================

export type VenueDetailsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  venue: VenueDetailsModalVenue | null;
};

export type VenueDetailsModalComponent = React.FC<VenueDetailsModalProps> & {
  AddressSection: typeof VenueAddressSection;
  DescriptionSection: typeof VenueDescriptionSection;
  AccessibilitySection: typeof VenueAccessibilitySection;
  ArrivalInstructionsSection: typeof VenueArrivalInstructionsSection;
  WcAndFacilitiesSection: typeof VenueWcAndFacilitiesSection;
};

/**
 * Modal dialog displaying detailed venue information matching design:
 * Header with venue details title, bold venue name heading,
 * address, description, accessibility notes, and full-width black close button.
 */
export const VenueDetailsModal: VenueDetailsModalComponent = ({
  isOpen,
  onClose,
  venue,
}) => {
  const { t } = useTranslation();
  const focusAfterCloseRef = useDialogFocusRestore(isOpen);

  if (!venue) {
    return null;
  }

  const titleId = `venue-modal-title-${venue.id || 'default'}`;
  const descriptionId = `venue-modal-description-${venue.id || 'default'}`;

  return (
    <Dialog
      id="venue-details-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      isOpen={isOpen}
      close={onClose}
      closeButtonLabelText={t('common.closeButton.altText')}
      focusAfterCloseRef={focusAfterCloseRef as React.RefObject<HTMLElement>}
      variant="primary"
      className={styles.modal}
    >
      <Dialog.Header
        id={titleId}
        title={t('event.venueModal.title')}
      />
      <Dialog.Content>
        <div id={descriptionId}>
          {venue.name && <h3 className={styles.venueName}>{venue.name}</h3>}
          <VenueAddressSection address={venue.address} />
          <VenueDescriptionSection description={venue.description} />
          <VenueAccessibilitySection
            accessibilityInfo={venue.accessibilityInfo}
            headingLevel={venue.name ? 'h4' : 'h3'}
          />
          <VenueArrivalInstructionsSection
            arrivalInstructions={venue.arrivalInstructions}
            headingLevel={venue.name ? 'h4' : 'h3'}
          />
          <VenueWcAndFacilitiesSection
            wcAndFacilities={venue.wcAndFacilities}
            headingLevel={venue.name ? 'h4' : 'h3'}
          />
        </div>
      </Dialog.Content>
      <Dialog.ActionButtons className={styles.actionButtons}>
        <Button
          variant="primary"
          theme={ButtonPresetTheme.Black}
          fullWidth
          onClick={onClose}
        >
          {t('event.venueModal.close')}
        </Button>
      </Dialog.ActionButtons>
    </Dialog>
  );
};

VenueDetailsModal.AddressSection = VenueAddressSection;
VenueDetailsModal.DescriptionSection = VenueDescriptionSection;
VenueDetailsModal.AccessibilitySection = VenueAccessibilitySection;
VenueDetailsModal.ArrivalInstructionsSection = VenueArrivalInstructionsSection;
VenueDetailsModal.WcAndFacilitiesSection = VenueWcAndFacilitiesSection;

export default VenueDetailsModal;
