import { test, expect } from '../fixtures/test';
import { ProfilePage } from '../pages/profilePage';
import { RegistrationPage } from '../pages/registrationPage';

test.describe('Guardian profile (live API) @live', () => {
  test('authenticated guardian can log in and visit the profile page', async ({
    authenticatedPage,
  }) => {
    const profilePage = new ProfilePage(authenticatedPage);
    const registrationPage = new RegistrationPage(authenticatedPage);

    await profilePage.goto('fi');
    await registrationPage.ensureGuardianRegistered();

    await profilePage.expectLoaded();
    await expect(profilePage.addChildButton).toBeVisible();
  });
});
