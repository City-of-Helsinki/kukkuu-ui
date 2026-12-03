import { test, expect } from '../fixtures/test';
import {
  createDefaultCmsMocks,
  createProfileApiMocks,
  mockCmsApi,
  mockKukkuuApi,
} from '../mocks';
import { ProfilePage } from '../pages/profilePage';

test.describe('Guardian profile (mocked API) @mocked', () => {
  test('authenticated guardian sees profile details and registered child', async ({
    mockedAuthPage,
  }) => {
    await mockCmsApi(
      mockedAuthPage,
      createDefaultCmsMocks({
        title: 'Tili',
        slug: 'profile',
        uri: '/profile/',
      })
    );
    await mockKukkuuApi(
      mockedAuthPage,
      createProfileApiMocks({
        firstName: 'Aino',
        lastName: 'Esimerkki',
        email: 'aino.esimerkki@example.com',
        phoneNumber: '0401234567',
        children: [
          {
            name: 'Leo Esimerkki',
            birthyear: 2020,
            themePathName: 'Musiikki',
          },
        ],
      })
    );

    const profilePage = new ProfilePage(mockedAuthPage);
    await profilePage.goto('fi');

    await profilePage.expectLoaded();
    await expect(profilePage.guardianNameHeading).toHaveText('Aino Esimerkki');
    await expect(
      profilePage.childAccordionHeading('Leo Esimerkki')
    ).toBeVisible();
    await expect(profilePage.addChildButton).toBeVisible();
  });
});
