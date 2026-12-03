import type { Page } from '@playwright/test';

const REQUIRED_COOKIES_BUTTON_SELECTOR = '.hds-cc__required-cookies-button';

/**
 * Dismiss the HDS 6.0.7 Cookie Consent banner if it appears.
 *
 * HDS 6 renders the cookie banner inside a Shadow DOM and validates per-group
 * SHA-256 checksums on `city-of-helsinki-cookie-consents`, so static cookie
 * injection no longer hides the banner. Playwright pierces Shadow DOM
 * automatically, allowing us to accept required cookies cleanly.
 *
 * Tests dedicated to cookie consent management should simply omit calling
 * this helper.
 */
export async function dismissCookieConsent(
  page: Page,
  timeout = 3_000
): Promise<void> {
  const acceptRequiredButton = page.locator(REQUIRED_COOKIES_BUTTON_SELECTOR);
  try {
    await acceptRequiredButton.waitFor({ state: 'visible', timeout });
    await acceptRequiredButton.click();
    await acceptRequiredButton.waitFor({ state: 'hidden', timeout });
  } catch {
    // Banner did not appear (already accepted or not rendered on this route).
  }
}
