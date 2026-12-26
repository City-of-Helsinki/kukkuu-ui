# Change Log

# 1.13.1

### Updated

- [#481](https://github.com/City-of-Helsinki/kukkuu-ui/pull/481) Update and sync the translations (from the spreadsheet).

# 1.13.0

### Added

- [#470](https://github.com/City-of-Helsinki/kukkuu-ui/pull/470) Add Lippupiste ticket system

# 1.12.0

### Added

- [#466](https://github.com/City-of-Helsinki/kukkuu-ui/pull/466) Support embedded videos in CMS pages. The feature is provided by a new version of React-Helsinki-Headless-Cms -library.

# 1.11.0

### Added

- [#461](https://github.com/City-of-Helsinki/kukkuu-ui/pull/461) Show localized language names in parentheses on main page

# 1.10.2

### Fixed

- [#460](https://github.com/City-of-Helsinki/kukkuu-ui/pull/460) Fix the URL locale handling

# 1.10.1

### Fixed

- [#458](https://github.com/City-of-Helsinki/kukkuu-ui/pull/458) Fix registration page redirect when profile exists

# 1.10.0

### Added

- [#445](https://github.com/City-of-Helsinki/kukkuu-ui/pull/445) Add enrolled Ticketmaster event page

### Changed

- [#443](https://github.com/City-of-Helsinki/kukkuu-ui/pull/443) [#451](https://github.com/City-of-Helsinki/kukkuu-ui/pull/451) Update Azure-pipeline configurations
- [#446](https://github.com/City-of-Helsinki/kukkuu-ui/pull/446) Implement new Ticketmaster password acquring flow
- [#449](https://github.com/City-of-Helsinki/kukkuu-ui/pull/449) Update Ticketmaster texts and translations

### Removed

- [#448](https://github.com/City-of-Helsinki/kukkuu-ui/pull/448) Remove occurrences from unenrolled Ticketmaster event page

# 1.9.3

### Changed

- [#450](https://github.com/City-of-Helsinki/kukkuu-ui/pull/450) Hide enrolment limit

# 1.9.2

### Added

- [#439](https://github.com/City-of-Helsinki/kukkuu-ui/pull/439) Browser tests with github login

### Changed

- [#436](https://github.com/City-of-Helsinki/kukkuu-ui/pull/436) Update rhhc and change link props + updated/refactored default configuration
- [#437](https://github.com/City-of-Helsinki/kukkuu-ui/pull/437) Replace Hurjaruuth's logo with a new one

# 1.9.1

### Fixed

- [#426](https://github.com/City-of-Helsinki/kukkuu-ui/pull/426) Remove unnecessary colon
- [#429](https://github.com/City-of-Helsinki/kukkuu-ui/pull/429) Fix login when using some other language than Finnish

# 1.9.0

### Added

- [#409](https://github.com/City-of-Helsinki/kukkuu-ui/pull/409) The venue address under the venue name
- [#411](https://github.com/City-of-Helsinki/kukkuu-ui/pull/411) The amount of the enrolment are limited by the values set in project. The full program can always be seen
- [#413](https://github.com/City-of-Helsinki/kukkuu-ui/pull/413) Support for defining menu and pages in the CMS
- [#419](https://github.com/City-of-Helsinki/kukkuu-ui/pull/419) Show notifications from the CMS
- [#422](https://github.com/City-of-Helsinki/kukkuu-ui/pull/422) Don't show new event label if child can't enrol into upcoming events.
- [#423](https://github.com/City-of-Helsinki/kukkuu-ui/pull/423) Use new upcomingWithOngoing filter

### Fixed

- [#414](https://github.com/City-of-Helsinki/kukkuu-ui/pull/414) Inaccessible modal content when it overflowed container

### Changed

- Show new event label only when child has upcoming events they cane enrol into

# 1.8.0

### Changed

- [#402](https://github.com/City-of-Helsinki/kukkuu-ui/pull/402) Azure-pipeline configurations
- [#407](https://github.com/City-of-Helsinki/kukkuu-ui/pull/407) Update QR-code content to have a link to the Admin-UI's ticket validation endpoint

### Changed

- Only support the amount of enrolments that's defined for the project
- List upcoming events and event groups even if the child has enrolled in them

# 1.7.0

### Changed

- [#398](https://github.com/City-of-Helsinki/kukkuu-ui/pull/398) Disallow API requests until user is authenticated
- [#398](https://github.com/City-of-Helsinki/kukkuu-ui/pull/398) Use new error codes when checking auth errors

### Fixed

- [#396](https://github.com/City-of-Helsinki/kukkuu-ui/pull/396) Occurrence refetching failing when occurrence did not have an event group

Also [dependencies are updated to the newest possible versions](https://github.com/City-of-Helsinki/kukkuu-ui/pull/397).

# 1.6.9

### Fixed

- [#391](https://github.com/City-of-Helsinki/kukkuu-ui/pull/391) Fixed left arrow buttons

### Removed

- [#392](https://github.com/City-of-Helsinki/kukkuu-ui/pull/392) Removed Ticketmaster notice from past events

# 1.6.8

### Fixed

- [#388](https://github.com/City-of-Helsinki/kukkuu-ui/pull/388) Render newlines in event groups descriptions

# 1.6.7

### Fixed

- [#386](https://github.com/City-of-Helsinki/kukkuu-ui/pull/386) Fix profile refetching after unenrol mutation

# 1.6.6

### Fixed

- [#384](https://github.com/City-of-Helsinki/kukkuu-ui/pull/384) Prevent users from accessing event group reservations when they are already enrolled

# 1.6.5

### Removed

- [#376](https://github.com/City-of-Helsinki/kukkuu-ui/pull/376) Removed corona info

# 1.6.4

### Fixed

- [#370](https://github.com/City-of-Helsinki/kukkuu-ui/pull/370) Fix broken authentication: Users accessing the www prefixed address of the production version of the service will now be redirected to the service address without the www prefix

# 1.6.3

### Added

- [#365](https://github.com/City-of-Helsinki/kukkuu-ui/pull/365) Coronavirus notice to the front page

### Changed

- [#367](https://github.com/City-of-Helsinki/kukkuu-ui/pull/367) Tanssintalo logo

# 1.6.2

### Added

- [#361](https://github.com/City-of-Helsinki/kukkuu-ui/pull/361) Links into partner logos

### Changed

- [#349](https://github.com/City-of-Helsinki/kukkuu-ui/pull/349) Into using a translation sheet that is managed by executive office
- [#350](https://github.com/City-of-Helsinki/kukkuu-ui/pull/350) Adjusted some translations
- [#360](https://github.com/City-of-Helsinki/kukkuu-ui/pull/360) Service description to allow for children born after 2020

### Fixed

- [#354](https://github.com/City-of-Helsinki/kukkuu-ui/pull/354) [Accessibility] Use same text content for screen readers and visual users in child list
- [#357](https://github.com/City-of-Helsinki/kukkuu-ui/pull/357) [Accessibility] Announce title on page changes
- [#356](https://github.com/City-of-Helsinki/kukkuu-ui/pull/356) [Accessibility] Incorrect tab order in occurrence list table
- [#358](https://github.com/City-of-Helsinki/kukkuu-ui/pull/358) Missing Finnish translation
- [#359](https://github.com/City-of-Helsinki/kukkuu-ui/pull/359) [Accessibility] Add contrast to checkbox input tick icon

# 1.6.1

### Changed

- [#341](https://github.com/City-of-Helsinki/kukkuu-ui/pull/341) Use GitHub flow instead of GitFlow

### Fixed

- [#345](https://github.com/City-of-Helsinki/kukkuu-ui/pull/345) Privacy policy link

# 1.6.0

### Added

- [#330](https://github.com/City-of-Helsinki/kukkuu-ui/pull/330) Support for event groups
- [#332](https://github.com/City-of-Helsinki/kukkuu-ui/pull/332) Logo of Kaapeli to the home page

# 1.5.1

### Added

- [#318](https://github.com/City-of-Helsinki/kukkuu-ui/pull/318) More context information to "No matching state found" error
- [#326](https://github.com/City-of-Helsinki/kukkuu-ui/pull/326) Temporary link for giving feedback

### Changed

- [#319](https://github.com/City-of-Helsinki/kukkuu-ui/pull/319) Hide clear all button from languages spoken at home
- [#325](https://github.com/City-of-Helsinki/kukkuu-ui/pull/325) Child forms are no longer validate with browser validation
- [#328](https://github.com/City-of-Helsinki/kukkuu-ui/pull/328) Use GitHub actions instead of Travis

### Fixed

- [#320](https://github.com/City-of-Helsinki/kukkuu-ui/pull/320) Missing ResizeObserver throwing an error on some platforms
- [#324](https://github.com/City-of-Helsinki/kukkuu-ui/pull/324) Profile link being visible on home page when user was not authenticated
- [#329](https://github.com/City-of-Helsinki/kukkuu-ui/pull/329) Broken error styles for some forms
- [#329](https://github.com/City-of-Helsinki/kukkuu-ui/pull/329) Overflowing time picker in event details view
- [#329](https://github.com/City-of-Helsinki/kukkuu-ui/pull/329) Occurrence info visual glitch in occurrence detail page

# 1.5.0

### Added

- [#302](https://github.com/City-of-Helsinki/kukkuu-ui/pull/302) Error handling for child already enrolled error
- [#305](https://github.com/City-of-Helsinki/kukkuu-ui/pull/305) Logo of Finnish National Gallery to the home page
- [#303](https://github.com/City-of-Helsinki/kukkuu-ui/pull/303) Option to subscribe to places once they become available
- [#312](https://github.com/City-of-Helsinki/kukkuu-ui/pull/312) Languages spoken at home field into the interface

### Changed

- [#299](https://github.com/City-of-Helsinki/kukkuu-ui/pull/299) Show no other button than log out for logged in unregistered users
- [#301](https://github.com/City-of-Helsinki/kukkuu-ui/pull/301) Update accessibility statement
- [#304](https://github.com/City-of-Helsinki/kukkuu-ui/pull/304) Show events as upcoming events also for a while after they have started
- [#313](https://github.com/City-of-Helsinki/kukkuu-ui/pull/313) No longer display an error when a user subscribes to notifications for an occurrence they have already subscribed to, instead refresh the page to fetch current most data
- [#313](https://github.com/City-of-Helsinki/kukkuu-ui/pull/313) Display a more specific error message when a user subscribes to notification for an occurrence which has available capacity

### Fixed

- [#299](https://github.com/City-of-Helsinki/kukkuu-ui/pull/299) Redirect to registration for users who don't have a profile yet
- [#307](https://github.com/City-of-Helsinki/kukkuu-ui/pull/307) Postal code validation
- [#308](https://github.com/City-of-Helsinki/kukkuu-ui/pull/308) Crashes on iPhones with iOS version older than 11.3
- [#309](https://github.com/City-of-Helsinki/kukkuu-ui/pull/309) Can not read property year of undefined error
- [#314](https://github.com/City-of-Helsinki/kukkuu-ui/pull/314) User being asked child's birthday twice while registering
- [#315](https://github.com/City-of-Helsinki/kukkuu-ui/pull/315) Back to event selection button not working when accessing the enrolment confirmation page through an invitation link

# 1.4.0

### Fixed

- Child list not showing changes without a refresh

### Changed

- [#289](https://github.com/City-of-Helsinki/kukkuu-ui/pull/289) Event invitation card to only have one link on mobile
- [#289](https://github.com/City-of-Helsinki/kukkuu-ui/pull/289) Event invitation card to list button as its last element

### Fixed

- [#293](https://github.com/City-of-Helsinki/kukkuu-ui/pull/293) Registration form final approval text
- [#291](https://github.com/City-of-Helsinki/kukkuu-ui/pull/291) Provide better accessible name for profile menu
- [#290](https://github.com/City-of-Helsinki/kukkuu-ui/pull/290) Mobile layout for event enrollment
- [#294](https://github.com/City-of-Helsinki/kukkuu-ui/pull/294) Profile view missing children on mobile

# 1.3.1

### Added

- [#285](https://github.com/City-of-Helsinki/kukkuu-ui/pull/285) When users access a child's information that is not attached to their account, they are redirected into a view that asks them to authenticate again

### Changed

- [#284](https://github.com/City-of-Helsinki/kukkuu-ui/pull/284) Use three letter week day abbreviations in English and Swedish

### Fixed

- [#284](https://github.com/City-of-Helsinki/kukkuu-ui/pull/284) Use the same date and time format everywhere with leading zeros removed

# 1.3.0

### Added

- [#279](https://github.com/City-of-Helsinki/kukkuu-ui/pull/279) Enable event participants CHILD_AND_1_OR_2_GUARDIANS choice

### Changed

- [#273](https://github.com/City-of-Helsinki/kukkuu-ui/pull/273) Refactor from our custom form components to HDS
- [#280](https://github.com/City-of-Helsinki/kukkuu-ui/pull/280) Make modal background semi-transparent grey

### Fixed

- [#277](https://github.com/City-of-Helsinki/kukkuu-ui/pull/277) Use Finnish time format
- [#278](https://github.com/City-of-Helsinki/kukkuu-ui/pull/278) Allow also LF as a line break in text content coming from API
- [#281](https://github.com/City-of-Helsinki/kukkuu-ui/pull/281) Fix a TypeScript error on profile page

# 1.2.1

### Fixed

- [#270](https://github.com/City-of-Helsinki/kukkuu-ui/pull/270) Update links to rekisteriseloste/description of the file

# 1.2.0

### Changed

Most notable changes:

- [#267](https://github.com/City-of-Helsinki/kukkuu-ui/pull/267) Improve usability by updating UI texts
- [#264](https://github.com/City-of-Helsinki/kukkuu-ui/pull/264) Add a title to brochure download link with the language translated
- [#266](https://github.com/City-of-Helsinki/kukkuu-ui/pull/266) Refactor the last local colour variables and add koros from HDS

See full list at https://github.com/City-of-Helsinki/kukkuu-ui/milestone/10?closed=1

# 1.1.1

### Known issues

If a user clicks the link in the invitation email after they have signed up, the event page looks like the sign up page. It should just show
information about the event.

### Changed

- [#256](https://github.com/City-of-Helsinki/kukkuu-ui/pull/256) Users can also change the email address when signing up
- [#257](https://github.com/City-of-Helsinki/kukkuu-ui/pull/257) Fix missing focus outline after upgrading HDS

# 1.1.0

Some notable changes:

- Users can now edit their email address
- Accessibility is improved by adding alt texts for icons that convey meaning ([#247](https://github.com/City-of-Helsinki/kukkuu-ui/pull/247) )
- Usability improvement on number fields: Hide confusing arrows

See https://github.com/City-of-Helsinki/kukkuu-ui/milestone/8?closed=1 for the full list of changes and fixes

### Changed

# 1.0.0

### Changed

Some notable changes:

- It should now be possble to sign up for events
- Users should now stay logged in as long as the browser tab is open
- Show a video on the front page
- Add pdf files with information about the project in many languages
- Support for Culture Kids projects coming after 2020
- Use Helsingfors logo in Swedish
- Upgrade all dependencies to their latest version
- Usability improvements with usage of the back button

See https://github.com/City-of-Helsinki/kukkuu-ui/milestone/7?closed=1 for all fixes

# 1.0.0-rc1

See https://github.com/City-of-Helsinki/kukkuu-ui/milestone/6?closed=1

### Fixed

- [#182](https://github.com/City-of-Helsinki/kukkuu-ui/pull/182) Display guardian name and child name same with user's input.
- [#181](https://github.com/City-of-Helsinki/kukkuu-ui/pull/181/) Ensure that login page is in user's chosen language.
- [#175](https://github.com/City-of-Helsinki/kukkuu-ui/pull/175/) Update CRA, node-sass and apollo to latest, fix dependency security warning.

# 0.2.0

### Added

- [#151](https://github.com/City-of-Helsinki/kukkuu-ui/pull/151) Enhance authentication flow, reduce token fetched on every
- [#159](https://github.com/City-of-Helsinki/kukkuu-ui/pull/159) Add child edit information button
- [#160](https://github.com/City-of-Helsinki/kukkuu-ui/pull/160) Edit profile modal & mutation
- [#161](https://github.com/City-of-Helsinki/kukkuu-ui/pull/161) Add edit child modal
- [#162](https://github.com/City-of-Helsinki/kukkuu-ui/pull/162) Add modal and mutation to edit guardian's information
- [#163](https://github.com/City-of-Helsinki/kukkuu-ui/pull/163) Add edit and delete child mutation
- [#167](https://github.com/City-of-Helsinki/kukkuu-ui/pull/167) Add delete prompt when user try to delete child from edit child modal.

### Changed

- [#172](https://github.com/City-of-Helsinki/kukkuu-ui/pull/172) Adjustments for small screens and modal fixes
- [#170](https://github.com/City-of-Helsinki/kukkuu-ui/pull/170) Change the MFA logo
- [#169](https://github.com/City-of-Helsinki/kukkuu-ui/pull/169) Improve analytics
- [#166](https://github.com/City-of-Helsinki/kukkuu-ui/pull/166) Add max-width for pages with text in them, fix footer links
- [#165](https://github.com/City-of-Helsinki/kukkuu-ui/pull/165) Profile adjustments: Use adult icon and smaller header
- [#164](https://github.com/City-of-Helsinki/kukkuu-ui/pull/164) Add Dot and remove Oodi as partners, shrink svg icons
- [#151](https://github.com/City-of-Helsinki/kukkuu-ui/pull/151) Enhance authentication flow, reduce token fetched on every route changes.

### Fixed

- [#158](https://github.com/City-of-Helsinki/kukkuu-ui/pull/158) Add production NODE_ENV to Travis CI to equivalent with Docker infra build
- [#151](https://github.com/City-of-Helsinki/kukkuu-ui/pull/151) Enhance authentication flow, reduce token fetched on every route changes.

## [4.0.2](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v4.0.1...kukkuu-ui-v4.0.2) (2026-12-26)


### Bug Fixes

* **browser-tests:** Bump TestCafe to 3.7.9 ([d7d0d46](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d7d0d469d99f20424ab6d39ed0b4654a8606a794))
* Declare CSP report URI build argument ([de36f2c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/de36f2c482a534d327c330d93648db954c0e6027))
* Disable child form fields while submitting ([e5f4c92](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e5f4c925798f92ac2e8f9142905e6516e92ae5b0))
* **profile:** Report child edit refresh failures separately ([4149072](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4149072cf0db80c5c202c346bbe72f61b027c582))
* **profile:** Wait for child updates before closing editor ([773564f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/773564f23972b7d5e8e05c1244e03252c5b9d15e))

## [4.0.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v4.0.0...kukkuu-ui-v4.0.1) (2026-12-10)


### Bug Fixes

* **i18n:** Update translations for all languages ([d0c1bb4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d0c1bb4b784eb14e0b8e8f3e2722c0838d1a7fe5))

## [4.0.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.18.4...kukkuu-ui-v4.0.0) (2026-12-09)


### ⚠ BREAKING CHANGES

* **profile:** redesign profile page with accordions and event groups
* **event:** redesign event details and integrate ticket systems
* **event:** add child events search page and routes
* **events:** Requires a kukkuu backend that exposes enrolmentDeniedReason and registrationOpensAt (City-of-Helsinki/kukkuu#640).

### Features

* **article:** Implement article archive, cards, and article page ([bddfea2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/bddfea24403d1ee412bc845fba61129c96d75365))
* **child:** Add default theme path selection and search notice ([2564985](https://github.com/City-of-Helsinki/kukkuu-ui/commit/256498518e471aec7792de8466bca68267e6490d))
* **cms:** Add HeadlessCmsPage component and dynamic page routes ([44c5d86](https://github.com/City-of-Helsinki/kukkuu-ui/commit/44c5d862e1a3909fc01f7d6b6a4291bab7b0163b))
* **cms:** Add persistent Apollo caching and accessible skeletons ([6f1d64c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6f1d64c66b4451703393795c12c28da3a22f1439))
* **cms:** Add query hooks, breadcrumb helpers, and routing utils ([b6f6da3](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b6f6da3178dc225570d95e8017aaaf683658d57c))
* **cms:** Bind CMS page content into home, search, and profile ([1580246](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1580246fe688ee3a9a75490f9b0a4fa17c1fc290))
* **cms:** Support relay pagination and synchronous cache restore ([1725de1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1725de179cec64fecdb50b70d6cca354e39aebfa))
* **common:** Add occurrence time utils, date badge and layout support ([1b7517b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1b7517b18705579ce077f252a85908c7a03bab68))
* **config:** Add CMS env variables and AppConfig getters ([6dc12bb](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6dc12bbd3892c3c271c63bee0a93ba3dad4d9eb3))
* **event:** Add child events search page and routes ([a403b4a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a403b4adbb1a20ac43efe43bc1fa01546c59bf79))
* **event:** Add event domain queries, types and occurrence utilities ([27e10d8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/27e10d837c535aca9168bfa18f56e11470c06285))
* **event:** Align event search card and hero metadata and badges ([3ddea5b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3ddea5bd1be151d0c774ec97c4161940a82340e6))
* **event:** Enable accessibility filter, display, and API languages ([a1365a6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a1365a6f4546dffb1293ee04af134848222124ff))
* **event:** List past occurrences in event occurrences table ([a63192c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a63192ca5302b62738bbbb5ef4f6c74ddddb4577))
* **event:** Migrate occurrenceLanguage to languages ([405246f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/405246f7b4adb9eb1d6a25f45ae5b0ba638c4a03))
* **event:** Redesign event details and integrate ticket systems ([a424117](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a4241175f11635f62d711d90ab0765246886547e))
* **event:** Redesign event occurrences table and venue modal ([e6e0ef2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e6e0ef2e1c33ff0861f0bcc53d8e8bb6c996d7d1))
* **event:** Responsive occurrences table and mobile accordion layout ([03ad927](https://github.com/City-of-Helsinki/kukkuu-ui/commit/03ad927f64d29126cfa8fd38d874aa6a8105d80c))
* **events:** Add registration opening time handling ([9dc8f0a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9dc8f0adb425389e3ed484e05b7f2712f261ba60))
* **events:** Display occurrence ending time and duration ([535d525](https://github.com/City-of-Helsinki/kukkuu-ui/commit/535d52579e6e01f25c9407d1ed62f78d1ddc915e))
* **events:** Fetch theme path options from GraphQL API ([26096e7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/26096e7c94709ccfc36f0110e55f11e46091ffc3))
* **events:** Implement event search and filter controls ([3645a0a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3645a0a03300d855e6c12049ab7bc0c61752f7c5))
* **events:** Move event search filtering and pagination to GraphQL API ([50adaed](https://github.com/City-of-Helsinki/kukkuu-ui/commit/50adaedd9cf168bcb65b11eae5a150883d4b2bd5))
* **events:** Query occurrence language for event occurrences ([6fd76fe](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6fd76fe5b82fe3aee64183e5e29c40f775289635))
* **events:** Replace cancel button with show enrolment button ([922ad26](https://github.com/City-of-Helsinki/kukkuu-ui/commit/922ad26ae9a55bf0e54dbfc9635ebb109d592e8f))
* **events:** Support family enrolment with extra participants ([dbaff20](https://github.com/City-of-Helsinki/kukkuu-ui/commit/dbaff2047a90b07609397f43d55d21d081966659))
* **home:** Redesign HomeInstructions with two 3-card sections ([1c48b22](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1c48b226301a3f01127fc66d8dc962ff08d9c31d))
* **home:** Replace contact section with dynamic CMS content ([abaea52](https://github.com/City-of-Helsinki/kukkuu-ui/commit/abaea52edfd25f1a53d3791d2d5c5e0b93012db2))
* **i18n:** Add UI-level CIMODE with URL parameter and footer toggle ([0ded326](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0ded3267ac47a178ba5d7adee56671d2cdceeecb))
* **i18n:** Update hardcoded service name and remove fallback texts ([27522fa](https://github.com/City-of-Helsinki/kukkuu-ui/commit/27522faa8725f2d0cbf26de8a77b66ebfa132860))
* **layout:** Integrate CMS page metadata and dynamic navigation ([7e8ca43](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7e8ca437041fd7d44fca525992192f9cb58f44cb))
* **navigation:** Replace RHHC Navigation with HeaderNavigation ([519cba5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/519cba543301379f2c1a76520b7f92080f23e109))
* **navigation:** Unify profile dropdown and mobile navigation menu ([d983ea4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d983ea4f1bdb579e5ad1ccc1a7c0ea56ea0bca6f))
* **profile:** Add email change info text to edit modal ([2feb1c2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2feb1c2bd9025fb6ded89b8694d5f8667d156aa9))
* **profile:** Add event group invitation letter modal ([7820bb6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7820bb602176d5a03d9b689e4ade34376b704481))
* **profile:** Redesign profile page with accordions and event groups ([e845ff9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e845ff99c1094d3ff52e4cfa93c61b74e2ef6aa8))
* **search:** Migrate availableOnly query filter to hasFreeSpots ([a3ab5f3](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a3ab5f3e288698ffdec27a56d9f736127ba11c50))
* **skeleton:** Add breadcrumb skeleton loader during cms fetch ([0383d07](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0383d07e6b6197c5d4b3b258f8229edc52345a71))
* **time:** Add occurrence start and end time helpers ([294c1c7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/294c1c7c202995893a9ca6b88257640b789fa09d))


### Bug Fixes

* **a11y:** Fix landmarks, headings, live regions, and search focus ([a2d7b0a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a2d7b0a519525446b73fe2fdc3e74efbbb9f27d0))
* **a11y:** Improve dialog triggers, focus, and ARIA semantics ([d93e0ba](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d93e0ba3de21da11e684b789a9ffafe27056dade))
* **a11y:** Improve forms, modals, links, tooltips, and ARIA semantics ([8daefbb](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8daefbb59a3c1ee43cc0860b764668678216e4a2))
* **a11y:** Remove nested main landmarks and empty HomeCmsContent h1 ([a819a60](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a819a6044299041c956a6f61d74b4f240586427b)), closes [#850](https://github.com/City-of-Helsinki/kukkuu-ui/issues/850)
* **article:** Use RHHC Apollo client for category lookup ([18cd244](https://github.com/City-of-Helsinki/kukkuu-ui/commit/18cd244fb2211a0acbf68ef9fd42f33e11a23586))
* **auth:** Prevent unauthorized login button from collapsing ([1afd997](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1afd9979a88ea5d0bad51734cee4bc6df87a0300))
* **ci:** Make CI use the repo's commitlint config ([3ed22b2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3ed22b22494fce7ff92bf12b355a1a6a85ffb5ee))
* **cms:** Avoid nested anchors in RHHC links and prefetch footer menu ([efd256d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/efd256d9e9cfcbc94e8af04f697f88a85414519a))
* **cms:** Balance hero and content spacing on CMS pages ([894a3ad](https://github.com/City-of-Helsinki/kukkuu-ui/commit/894a3ad69ba679c95325ed747ec1013579e32d1e))
* **cms:** Clear apollo cache on language change ([9ee4016](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9ee4016c336c8047db0a196c8aae0d0f026285da))
* **cms:** Match exact URL origin in getRoutedInternalHref ([c2f25e2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c2f25e240c808d7e26fbea21ffe57d848cf2b0ad))
* **cms:** Preserve locale and refetch Apollo queries on language change ([3fac661](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3fac661b92a8132a700a10bc95f34a360f3131c9))
* **cms:** Purge expired persisted cache on boot ([5c147f9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5c147f90d25595718c664c8042159f3b9b94b24a))
* **cms:** Reduce excessive space between h1 and content ([1c7a215](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1c7a2155539475871da6c941dc222514bb92c1b9))
* **cookie-consent:** Render CookieSettingsPage on cookie consent page ([28da8f1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/28da8f1026eb15888ec24b01d65aaa4eaa8dd8a2))
* **csp:** Allow localhost and 127.0.0.1 in development CSP ([e161b71](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e161b71057b73fca6559ffbe3819ea98e08f6be0))
* **csp:** Allow Sentry ingestion in the meta CSP connect-src ([1c66edf](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1c66edf14fa4c5aec07244aea9f950b2431cfb16))
* **e2e:** Align test JWT issuer with backend and add clock skew leeway ([722bea1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/722bea1f812fcd9f1224b1890c1c037d41251505))
* **event,search:** Refine search cards, badges, and filter UI ([0caa5c8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0caa5c8fd815e5cba0a984c29fac0ecfa6e15ada))
* **event:** Handle ineligible, past, and unpublished enrol errors ([c50c51d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c50c51d4c19906a91f51404f9c40456069c68287))
* **event:** Include eventQuery in occurrence refetch queries ([f8ba6a5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f8ba6a5dce3f7b0b18521307403e713c2615d684))
* **event:** Localize ticket system errors and capture to Sentry ([595e654](https://github.com/City-of-Helsinki/kukkuu-ui/commit/595e654b57167f38d6d8de8672e52d1b81f72a7a))
* **event:** Refine hero spacing, sidebar color, and modal cards ([c276a0a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c276a0ad5ad0deabe087cafcffa575bd61de1afd))
* **event:** Remove divider line above occurrences and ticket section ([5684755](https://github.com/City-of-Helsinki/kukkuu-ui/commit/568475535f74e644b5a6dec5557894773cf337f5))
* **event:** Render HTML and bare URL links in event description ([a998345](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a9983459659aeaf7109b7095341afbf739722bd2))
* **events:** Normalize external ticket system URLs ([22b43e5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/22b43e565c06ff3386ac2c26dc2da5b32ec71477))
* **event:** Style occurrences table and sidebar links ([6048c70](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6048c706c9ea62c2f28bc3917adbf6fa08fd898e))
* **event:** Support whiteTags in hero and dark badge variants ([4674df0](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4674df0a288ce4f171c8604aabcee725227580b2))
* **event:** Update hero spacing, image border, and sidebar background ([fed5176](https://github.com/City-of-Helsinki/kukkuu-ui/commit/fed51761328de637a811044d89dff075cd2337e2))
* **event:** Use coloured badges in event hero ([3cd45f5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3cd45f577bd5645c5511192f39f81270daad98cb))
* **event:** Use speechless and universal access icons consistently ([cf302fd](https://github.com/City-of-Helsinki/kukkuu-ui/commit/cf302fd84c3e64c4e3642401540f8762bd243f92))
* **footer:** Render separator between each CMS footer link ([bcc3bb3](https://github.com/City-of-Helsinki/kukkuu-ui/commit/bcc3bb3e40958bd269c6c74f2ea05fbb95c19cdc))
* **footer:** Use hds dark variant and remove custom background override ([8adac52](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8adac521619b2d89110cf7fd327e7c0670a48d5a))
* **hero:** Add bottom padding under heading on dynamic cms pages ([1a2c8ad](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1a2c8ade76f963ac250340eabcfc5ab6e1a20668))
* **hero:** Preserve line breaks in hero heading and ingress text ([c711be8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c711be8a63e1849a7435c8d5e3aa2f83a9f95145))
* **home,cms:** Align preliminary form and CMS link icons ([3820226](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3820226cd9e60eda4067614e3b5fbf3bfc5c89a0))
* **home:** Align hero content with standard page container ([03d9fdf](https://github.com/City-of-Helsinki/kukkuu-ui/commit/03d9fdfca330c713fe8f1d548d233e9929b6372e))
* **home:** Match preliminary form heading style and update texts ([24df304](https://github.com/City-of-Helsinki/kukkuu-ui/commit/24df304926abe2de9c906965b6881a8c89533f0d))
* **home:** Use basic Koros wave type in HomeHero ([69788f5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/69788f5bd061ab0742f4c063112288b60e1faced))
* **i18n:** Add missing translation keys and fix namespaces ([d65b60c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d65b60cdaf9b92aa36be7d897613fc7f071bdbde)), closes [#850](https://github.com/City-of-Helsinki/kukkuu-ui/issues/850)
* **layout:** Add spacing after koros and unweight hero titles ([171e06c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/171e06ccb6b7ad8ebfa60080c196a63fad87ce79))
* **layout:** Adjust hero heights without ingress and add bottom margin ([d9f699e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d9f699ebce1d1dcad65f76be0b2d8e9ab410fb14))
* **layout:** Align breadcrumb containers with content layout ([52d8204](https://github.com/City-of-Helsinki/kukkuu-ui/commit/52d82041ac751ed1beb3bc58810de57bb2a7d2c8))
* **layout:** Mark PageLayout props as Readonly ([7dab7f6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7dab7f6b9fab0f42a50abeb8b3c023605a17d1a1)), closes [#864](https://github.com/City-of-Helsinki/kukkuu-ui/issues/864)
* **layout:** Prevent HDS dialog from narrowing mobile layout ([b918328](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b91832866428208ee8761d45fba70cbc0c92f007))
* **navigation:** Cancel pending mobile menu close on unmount ([9370c9d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9370c9d282a6864ecdcc391e0b243839b932570c)), closes [#864](https://github.com/City-of-Helsinki/kukkuu-ui/issues/864)
* **navigation:** Close mobile menu when user menu item is clicked ([371725b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/371725b427d4095d72df1e1d9e134b8e3eef0335))
* **navigation:** Position menu skeleton within navigation row ([e35335f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e35335fdb7b12712857c2bd3a0f04ec2bcd6dee9))
* **navigation:** Preserve query string when switching language ([b47a3f9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b47a3f9f9f070c041906b90f443db42d49e784f0)), closes [#850](https://github.com/City-of-Helsinki/kukkuu-ui/issues/850)
* **navigation:** Route internal links and breadcrumbs via React Router ([18b53e2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/18b53e2f398e4798eafd4608f0755d1a8145467c))
* Prevent blur from enabling email edit and fix badge text contrast ([d7f39c0](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d7f39c050bbb7ba7de650979d0496314c2d48704))
* **profile,child:** Align edit modals layout and HDS button order ([0b69688](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0b69688dd1209e6ff0a7fc85f5b044f30eb338a1))
* **profile:** Handle all enrolment denials in profile event cards ([8e87866](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8e87866f4341a877165cb48d40f65719683116ee))
* **profile:** Improve children list accessibility semantics ([ac63525](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ac63525d0fe4c96e280b9da7504992cd44b966ec))
* **profile:** Keep ongoing enrolments visible and move ended to past ([135565e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/135565e9cabb8b88354b299f5fa26ca14fd91fd3))
* **profile:** Make enrolled card action buttons full width on mobile ([6369759](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6369759340a08ab2b73d724596f289d5a72cb9d6))
* **profile:** Prevent page reload on background token renewal ([dc7c76c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/dc7c76c451911efa1479db1461c2e196b35bcb2b))
* **profile:** Share EditDetailsButton and align icon ([c97dba5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c97dba5e697351f9bfd73b7c767a0bbe5168e40b))
* **profile:** Show error state with retry in child accordion ([3d5a53c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3d5a53ccdcdaa84f57262ef73a61fc97add730b0))
* **profile:** Use green enrolled badge under title ([701c319](https://github.com/City-of-Helsinki/kukkuu-ui/commit/701c31917c499261b03300a9dcf1d4775e1486f9))
* **routes:** Drop useHashAnchorLinks and fix locale redirect history ([2878476](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2878476710ecbecf780ed60c06103206ba8ecc06))
* **routes:** Eliminate front-page and login flashes during navigation ([e65c71a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e65c71acd5cbb55a180fe5874ddb982525f880fa))
* **routes:** Preserve scroll and focus on back navigation ([0a7d124](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0a7d12406a4b257e84b15fcfe01b0b5d0da9b31b))
* **routes:** Use ScrollRestoration and remove legacy route wrappers ([06819ef](https://github.com/City-of-Helsinki/kukkuu-ui/commit/06819ef32bc2f17f99605632ec9bca5c1e1f1791))
* **search:** Improve GraphQL error UI, translations, and Sentry logging ([6e42292](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6e42292373b11043e3e30835440edf780fc04f8d))
* **search:** Preserve draft edits and empty option lists on sync ([988c0ba](https://github.com/City-of-Helsinki/kukkuu-ui/commit/988c0ba0f99e6f5cee4068badd529ae2f019f82b)), closes [#864](https://github.com/City-of-Helsinki/kukkuu-ui/issues/864)
* **search:** Remove duplicate asterisk from child selector label ([4859a71](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4859a7119457526c9deab235f1f7f98be7d4608b))
* **search:** Use skeleton loader and scroll offset for event results ([e0f0574](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e0f05747809df5bef6642b05a17f555747ef9203))
* **search:** Validate URL filter values against known options ([d0f8803](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d0f8803a2b36388fe67ae0caf5fcdfba41dcc0f1)), closes [#850](https://github.com/City-of-Helsinki/kukkuu-ui/issues/850)
* **sonar:** Fix regex backtracking and floating promise ([6db1d90](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6db1d9067fdf33e6586149aa5bbf55e9ac87ec1a))
* **ui:** Address code review feedback on skeleton, footer, and profile ([0214b49](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0214b49efd165a9e3696859e6423e2dfef33037d))
* **ui:** Remove custom dialog action button width overrides ([a08a26f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a08a26fdf4f129e0488d383a77d299128fae01d4))


### Performance Improvements

* **event:** Eliminate spinner flash when navigating to event details ([e49ad13](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e49ad13d4ecd35503d4fcde3009de0e912111257))


### Reverts

* 3da0397 / move CSP to nginx headers and allow Sentry ingestion ([49941c7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/49941c7c80facb610b46010753e7fac6c4659acc))


### Documentation

* Add AGENTS.md and link it from README ([985f0c6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/985f0c6f80d6357c6374e11cb3438122a41fd344))
* Improvements to search docs ([323131c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/323131c3b87e35850c8812c912cfc2fdc1bab8b8))
* **search:** Document invalid URL filter parameter handling ([bc5ed0d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/bc5ed0dd8593db9a4a767f6f1138d566ff8169c8))

## [3.18.4](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.18.3...kukkuu-ui-v3.18.4) (2026-12-03)


### Dependencies

* Bump react-router from 8.3.0 to 8.5.1 ([d965c98](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d965c9821d1ceb63278a1fc1f251614a37229500))

## [3.18.3](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.18.2...kukkuu-ui-v3.18.3) (2026-11-26)


### Bug Fixes

* Update img role queries for testing-library/dom 10 ([c60a41b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c60a41b3e1fa6fddc30d1474ae8661d06a5eb1c8))


### Dependencies

* Bump i18next from 24.2.2 to 26.3.4 ([cf6ac7b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/cf6ac7b36bac4c0bb774d82207d8689cf5287998))

## [3.18.2](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.18.1...kukkuu-ui-v3.18.2) (2026-11-13)


### Bug Fixes

* Add missing runtime environment variables ([6b306a7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6b306a78c49c99e023812b6936d99c7faec174fa))
* Move CSP to nginx headers and allow Sentry ingestion ([3da0397](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3da0397edd105119ad2f0d86e8a6bdbe4849b3a5))
* Sonar reliability fixes ([857d2dc](https://github.com/City-of-Helsinki/kukkuu-ui/commit/857d2dc0497dba1edc0695e757c69a6601486e1e))
* Update env-config.js script version to v2 ([53c0a8b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/53c0a8b0bf84058ac9cac93a56d4d9cda86242ed))

## [3.18.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.18.0...kukkuu-ui-v3.18.1) (2026-10-30)


### Bug Fixes

* Use latest Node.js 24 LTS Refs: KK-1605 ([dd98ff8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/dd98ff8e9980a67558a3d70c41a97f771d8e2114))


### Dependencies

* Bump deps ([bad37f5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/bad37f5230d21ad6101248aadfd6bb3c97bf012a))
* Bump dompurify from 3.4.13 to 3.4.16 ([5e6996f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5e6996f0e774cc2eb0faa9dccaa16e258c933682))
* Dompurify minimumReleaseAgeExclude Refs: RATY-357 ([2508d7d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2508d7d615602253d5e7bdc395a13312c27f8d6a))

## [3.18.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.17.5...kukkuu-ui-v3.18.0) (2026-10-14)


### Features

* Generate third-party license notices at build time ([730e7d5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/730e7d5ed2cae4a0859f55f13cfd5195bf2d2f6b))

## [3.17.5](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.17.4...kukkuu-ui-v3.17.5) (2026-09-16)


### Bug Fixes

* Vitest upgrade fixes Refs: RATY-357 ([edab2b5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/edab2b5483c02c642ce3d34885fb4cbe06306636))


### Dependencies

* Bump vitest from 4.1.2 to 4.1.11 ([8a995fe](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8a995feb84d267d240eb8bf692b4c197264cc830))

## [3.17.4](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.17.3...kukkuu-ui-v3.17.4) (2026-09-14)


### Bug Fixes

* Memoize context values, dedupe handlers and stable list keys ([989499e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/989499e727885281a616b480f2e2e0a5bdf2aa76))
* Sonar maintainability issues ([1a8959f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1a8959fd8028a207d5d05f72a89b3187f1a434cd))


### Dependencies

* Browserslist minimumReleaseAgeExclude ([097663e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/097663ee183fb2ac8dfb94f2301201970fe12d9a))
* Bump @faker-js/faker from 9.4.0 to 10.5.0 ([99e317e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/99e317e36f18e5cfe7ac92cfb5aadfef2e3aa9b0))
* Bump browserslist from 4.24.4 to 4.28.7 ([f02638d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f02638d389759ec3ebe6d1bcbca234f2d61a04d4))

## [3.17.3](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.17.2...kukkuu-ui-v3.17.3) (2026-08-31)


### Bug Fixes

* Dependabot alert fixes ([b6bbeec](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b6bbeecbaf59605833162aa1165498f0ec8b8ecc))
* Sonar reliability issues KK-1550 ([#774](https://github.com/City-of-Helsinki/kukkuu-ui/issues/774)) ([e4c487f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e4c487fde8b81f62819f10e3306129031cd2ade1))

## [3.17.2](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.17.1...kukkuu-ui-v3.17.2) (2026-08-17)


### Bug Fixes

* Show event password verbatim, not uppercased ([5aca20e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5aca20edd1d7abd05a150e63b7ff60669774934b))

## [3.17.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.17.0...kukkuu-ui-v3.17.1) (2026-08-12)


### Bug Fixes

* Prefer Number static methods over global numeric helpers ([7449311](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7449311ff8f5ae48ee27efea0e32bf4dd162ae80))
* Stuck Dependabot workflows ([#768](https://github.com/City-of-Helsinki/kukkuu-ui/issues/768)) ([fd531ec](https://github.com/City-of-Helsinki/kukkuu-ui/commit/fd531ec2d1a9e384e24cde361e9b1343efa07cb2))
* Update headless cms HCRC-194 ([#758](https://github.com/City-of-Helsinki/kukkuu-ui/issues/758)) ([70c6ae8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/70c6ae81ba187ba8e2ae9980b691a78b7a781586))


### Dependencies

* Bump dompurify from 3.4.0 to 3.4.11 ([6796ee2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6796ee2f45a5aa3b008d0172425e578a149f6aef))
* Bump dompurify from 3.4.12 to 3.4.13 ([d82b497](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d82b497f12c020ae9d70f6f5a4f61878f2315789))
* Bump react-router from 7.15.1 to 8.3.0 ([3387aab](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3387aab97567e2857bea3c223c44e4dc321167b1))
* Bump vite from 8.0.5 to 8.0.16 ([dc40da5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/dc40da5a8186c0ae7bd92a6deb7253145359efe8))
* Dompurify minimumReleaseAgeExclude Refs: RATY-357 ([9bd164d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9bd164d33cb95d329fae28bf1805572641f9ae7c))
* Dompurify release age exclude Refs: RATY-357 ([e3ec827](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e3ec827662091eda02d749b902c847bd710f5f6c))

## [3.17.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.16.0...kukkuu-ui-v3.17.0) (2026-06-08)

### Features

- Update to react 19 and hds 6 ([ccbf060](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ccbf0600f40d7f9868484a4b8e106caecf1abcd7))

## [3.16.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.8...kukkuu-ui-v3.16.0) (2026-06-05)

### Features

- Added runtime environment configuration ([ca1f46d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ca1f46d70e6e12948e8a53375adb18a5a097c86b))
- Replace yarn with pnpm ([be3f562](https://github.com/City-of-Helsinki/kukkuu-ui/commit/be3f562ac8bc9f8259451ff3723c8491e0fe6c1f))

## [3.15.8](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.7...kukkuu-ui-v3.15.8) (2026-06-04)

### Dependencies

- Bump react-router from 7.12.0 to 7.15.0 ([c08d978](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c08d9780f50ab41e5385b28ecf75e642b0591fec))

## [3.15.7](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.6...kukkuu-ui-v3.15.7) (2026-05-11)

### Dependencies

- Bump @babel/plugin-transform-modules-systemjs ([2a000c7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2a000c7e86370f0bedfaac690ea44ed4368accc0))
- Bump fast-uri from 3.0.6 to 3.1.2 ([c6c0b4c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c6c0b4cd253a3e07ff5e912ecf162324ba7cf6f8))

## [3.15.6](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.5...kukkuu-ui-v3.15.6) (2026-04-23)

### Bug Fixes

- Refresh profile context after enrolment mutations ([2b16723](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2b16723bf0c4d12ac0a7bb6a1ebc63dc516f6a7f))

## [3.15.5](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.4...kukkuu-ui-v3.15.5) (2026-04-22)

### Bug Fixes

- New invitation fix ([528209f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/528209f35835afdab6ce3b350f31ee8c1a48e00a))

### Dependencies

- Bump dompurify from 3.3.2 to 3.4.0 ([9d61167](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9d61167d6b3ab54ce444ce3f9ce2baea1c7ce717))

## [3.15.4](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.3...kukkuu-ui-v3.15.4) (2026-04-09)

### Bug Fixes

- Restore typecheck for HDS select wrappers ([6d3bf37](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6d3bf37b4f97ebb2956aa444afc57d6736e5154b))

### Dependencies

- Add lodash resolution to fix code injection vulnerabilities ([f4eab7e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f4eab7e329413cd23a9f6466089b0e01d28dc42d))
- Bump lodash from 4.17.23 to 4.18.1 ([496b78f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/496b78f61516c89d6f9b6268e95c0f472cf338bf))
- Bump lodash-es from 4.17.23 to 4.18.1 ([7b1c034](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7b1c0342163770277aeccc1bc5b9b03ac7fd3104))
- Bump vite from 8.0.3 to 8.0.5 ([442633e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/442633e5d96c6ba6685ee1eab97e835b378e09dd))
- Enforce documented security resolutions ([6562061](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6562061b5f78af13c8b00f5ae7fbff2cda7a2868))
- Remove redux dependency and update import statements for thunk ([3b69397](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3b693974538898a92bc5b9a64e6814c87ca474b4))
- Remove unused @graphql-codegen/add package ([a1c0799](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a1c0799b3fdd9a4389c3287191554a33bec8337b))
- Remove unused @types/react-redux package ([7e0bbc8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7e0bbc860d2fb3d4508909fb2884f998b8efc3da))
- Remove unused @vitejs/plugin-react package ([7811a38](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7811a38a4adf8cd930510a17e8ec9d9375f954de))
- Remove unused codecov package ([e1eceb7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e1eceb74b8ce5c81e890bb0ca41993f988df0d73))
- Remove unused css-what package ([a4d65c4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a4d65c410cd4eadf4272b6137d07b1c21476477c))
- Remove unused html-react-parser package ([fb10a04](https://github.com/City-of-Helsinki/kukkuu-ui/commit/fb10a04829eb661c653123e82dea5e547ae0df48))
- Remove unused oidc-client package ([f63fcc1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f63fcc1ff8864e7f30e56461b5bb0c7c6aa432f3))
- Remove unused prop-types package ([0ebd17d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0ebd17dab842211c5d7f095aea5c227247efcf74))
- Replace Vite ESLint plugin with @nabla/vite-plugin-eslint ([3a500d2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3a500d2e76cabf2e86ca2348c1edd31bcbff3735))
- Update @city-of-helsinki/react-helsinki-headless-cms to 3.0.1 ([5911400](https://github.com/City-of-Helsinki/kukkuu-ui/commit/59114003831d0f3f172707f083211f1a5c705b95))
- Update babel runtime to version 7.29.2 ([d844620](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d8446205b725fd895bb306bf03eb506ec5347639))
- Update brace-expansion to versions 1.1.13 and 2.0.3 ([2cf56c3](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2cf56c3a7aed59aa27065a2893a04cce61c3e4c4))
- Update js-yaml to version 4.1.1 ([2d92676](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2d926767a94ae3f2d6fcefa7d2aef8e45146282a))
- Update minimatch to fix ReDoS vulnerability ([4111555](https://github.com/City-of-Helsinki/kukkuu-ui/commit/41115551f72e0eb3aa90e2dc4fe71bb16221dcbe))
- Update rollup packages to version 4.60.1 ([84dde13](https://github.com/City-of-Helsinki/kukkuu-ui/commit/84dde134740c8d635d495c397abb5e000b47cd9d))
- Update sass to 1.98.0 and immutable to 5.1.5 for security ([b3efbc1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b3efbc10cd64b6440c3ad55ecf8e86fb46399eab))
- Update underscore to fix ReDoS vulnerability ([60b5012](https://github.com/City-of-Helsinki/kukkuu-ui/commit/60b5012fec0912a73d4b315ab2d1ccdaf4c43e59))
- Upgrade to Vite 8 and fix redux-persist compatibility ([a725ed5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a725ed5a642eeeb7027124412a42abd8510f2b30))

## [3.15.3](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.2...kukkuu-ui-v3.15.3) (2026-03-23)

### Dependencies

- Bump eslint and plugins Refs: RATY-299 ([49962d6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/49962d66c74e59a87cc1cba0992612b5514e3b1d))
- Bump flatted from 3.4.1 to 3.4.2 ([32aeb0c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/32aeb0c222d4a858277c64d545307a9e90416f32))

## [3.15.2](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.1...kukkuu-ui-v3.15.2) (2026-03-17)

### Dependencies

- Bump flatted from 3.3.2 to 3.4.1 ([f09f026](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f09f026dcf85f438b9689a0bea9b8459ab7d2f8d))

## [3.15.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.15.0...kukkuu-ui-v3.15.1) (2026-03-17)

### Bug Fixes

- Add authentication cookies to consent settings ([d573ace](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d573ace83b398005845c3b621300d550a1cae99c))

## [3.15.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.14.2...kukkuu-ui-v3.15.0) (2026-03-17)

### Features

- Update to hds 4.9.0 ([#720](https://github.com/City-of-Helsinki/kukkuu-ui/issues/720)) ([7af8057](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7af80574655a84e84b6f4d03890f90dd854beded))

### Dependencies

- Add glob@^10.5.0 resolution Refs: RATY-299 ([cb5e88e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/cb5e88e1980562f7e1579fe942531eb13e0a7c83))
- Bump dompurify from 3.2.4 to 3.3.2 ([fffd1b7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/fffd1b7382b43ddf2bd4121d0f7ce420647a3676))
- Migrate eslint to v9 Refs: RATY-299 ([8ecb372](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8ecb372949740ca874115e17136100aa963ef958))

## [3.14.2](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.14.1...kukkuu-ui-v3.14.2) (2026-01-28)

### Dependencies

- Bump diff from 4.0.2 to 4.0.4 ([#719](https://github.com/City-of-Helsinki/kukkuu-ui/issues/719)) ([48340d0](https://github.com/City-of-Helsinki/kukkuu-ui/commit/48340d0d4ebe6cb8807d8731d81e850717e1bed7))
- Bump lodash from 4.17.21 to 4.17.23 ([#722](https://github.com/City-of-Helsinki/kukkuu-ui/issues/722)) ([f2a7603](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f2a76030703e724c26680083ab2897089fa0f016))
- Bump lodash-es from 4.17.21 to 4.17.23 ([#721](https://github.com/City-of-Helsinki/kukkuu-ui/issues/721)) ([2c2d1a5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2c2d1a56a6dd0528e8503f8d960aefa272637e8c))

## [3.14.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.14.0...kukkuu-ui-v3.14.1) (2026-01-23)

### Bug Fixes

- Handle GraphQL errors in profile child check ([44ca3e4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/44ca3e46fce0dfe1fd4325e09a22a1a343de0c32))

## [3.14.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.13.1...kukkuu-ui-v3.14.0) (2026-01-13)

### Features

- Hardening npm install RATY-280 ([#715](https://github.com/City-of-Helsinki/kukkuu-ui/issues/715)) ([c256804](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c256804ab8bb2245fcdcfd1469bd54fa9bf27693))

### Bug Fixes

- Remove feedback button ([71f4cd4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/71f4cd4633b2225376f0376bfa088ee799c8e53a))
- Testcafe settings ([6d655be](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6d655bead74be16c6172bb8924294ce8c160373f))

### Dependencies

- Bump react-router from 7.5.2 to 7.12.0 ([3afe6e8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/3afe6e8b920f010cd19b2c33fece7747d10e9ca2))

## [3.13.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.13.0...kukkuu-ui-v3.13.1) (2025-12-09)

### Dependencies

- Bump jws from 3.2.2 to 3.2.3 ([6279706](https://github.com/City-of-Helsinki/kukkuu-ui/commit/627970601c859307943e666b1ff1a4087d22ebba))
- Bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([8b9d9c7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8b9d9c7de8c29a563997c5eb85269d5bbdbcbccf))
- Bump validator from 13.15.20 to 13.15.22 ([2dab79b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2dab79b5fc06e09716acee5ef7c61ed087901392))
- Upgrade jsonwebtoken to 9.0.3 ([8a51c27](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8a51c274265b7e0b79964df2db6b066dce9f4c76))
- Upgrade uiw md packages to latest ([f3ddd50](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f3ddd50ed45939fb547bf89e48d33890da7305ac))

## [3.13.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.12.2...kukkuu-ui-v3.13.0) (2025-11-26)

### Features

- Add csp report-uri Ref: KK-1474 ([4f89797](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4f89797b3774ae1ddfcd05406e98ace6a5440e5a))
- Enable cloud Sentry Ref: KK-1474 ([03c22ed](https://github.com/City-of-Helsinki/kukkuu-ui/commit/03c22ed929cb21ffe165c1439db8058a6a3b2fe1))
- Generate sourcemaps Ref: KK-1474 ([03c22ed](https://github.com/City-of-Helsinki/kukkuu-ui/commit/03c22ed929cb21ffe165c1439db8058a6a3b2fe1))

### Bug Fixes

- Don't expose entire process.env to define ([43b2a22](https://github.com/City-of-Helsinki/kukkuu-ui/commit/43b2a2261d5a067fa66be5148f4a073198ea1124))
- Links to privacy policy ([0200bcd](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0200bcd09e8a91178086b5ea87cfec2b3f5876b1))
- Use correct release variable Ref: KK-1474 ([e53bcaa](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e53bcaa4c503c4dc210bf9d21e0f61cb639065f0))

### Dependencies

- Bump validator from 13.12.0 to 13.15.20 ([#703](https://github.com/City-of-Helsinki/kukkuu-ui/issues/703)) ([453d6e2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/453d6e28eb8ffa1173d4fdcb88a239636545b929))
- Bump vite from 6.3.6 to 6.4.1 ([369eded](https://github.com/City-of-Helsinki/kukkuu-ui/commit/369ededf777c126ce4c653b66e3491808e8b7df2))

## [3.12.2](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.12.1...kukkuu-ui-v3.12.2) (2025-10-06)

### Bug Fixes

- Stricter yarn configuration ([2f3a899](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2f3a8994a5b46c39a44c63ef14a43b84a5225f55))

### Dependencies

- Bump vite from 6.0.14 to 6.3.6 ([#697](https://github.com/City-of-Helsinki/kukkuu-ui/issues/697)) ([087a1b6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/087a1b68bac2926b92b103908686fd76f04bdf51))

## [3.12.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.12.0...kukkuu-ui-v3.12.1) (2025-09-12)

### Bug Fixes

- React-router 7.5.2 fix imports ([b051f33](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b051f33d6aec5309a95cd5415258c9ec821b0499))

### Dependencies

- Bump form-data from 4.0.1 to 4.0.4 ([c759d10](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c759d10025b734ec7cd1fbc2fb1bb1f2bead991a))
- Bump react-router from 7.1.3 to 7.5.2 ([af5fb12](https://github.com/City-of-Helsinki/kukkuu-ui/commit/af5fb12998e1aa1616965b2b415349ca03727c5b))
- Jsdom to 26.1.0 ([0ff4460](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0ff44606080d4845dacd777cb59da0d64e6f1337))

## [3.12.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.11.2...kukkuu-ui-v3.12.0) (2025-06-05)

### Features

- Unenrolment should be available only over 48h before occurrence ([d1f836c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d1f836c2535f94c8e661a69aa42503e5c6c6b05a))

### Bug Fixes

- Define default locale for external authentication process ([b9d0804](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b9d080448f321139b4afe8459966d0fa03f5aac2))
- **docker:** Add VITE_ENROLMENT_CANCELLATION_TIME_LIMIT_HOURS buildarg ([b2a24b1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b2a24b1471062c7d4ef5c091f6d2dcb0825d183f))
- **error:** Add missing error element to router ([074e8f8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/074e8f8c53d975c6daefda79017f259351a4303c))
- **error:** Add missing HTTP50X page for Nginx ([79d7d84](https://github.com/City-of-Helsinki/kukkuu-ui/commit/79d7d84de78c30491ad1f6a6f0193a39d6f44cca))
- Improve child notes explanation text in means of privacy policy ([31b61bf](https://github.com/City-of-Helsinki/kukkuu-ui/commit/31b61bf438f090a035e26fcb9692356f8f604f08))

## [3.11.2](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.11.1...kukkuu-ui-v3.11.2) (2025-05-28)

### Bug Fixes

- Configure commitlint to ignore dependabot commits & set more rules ([ed32114](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ed32114e10b2e5cfdbb707ee679717a1c94c5332))
- Layout test by using useLocation consistently from react-router-dom ([d3f2379](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d3f2379aad09d40d5be3e7686d038ba6b7b2d7e7))
- Set dependabot reviewers for ratkaisutoimisto ([1767f44](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1767f44906afbc2acf22bb6dd28b440c8459b881))

## [3.11.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.11.0...kukkuu-ui-v3.11.1) (2025-03-11)

### Bug Fixes

- **notification:** Fix routing of internal hrefs in Notification ([#669](https://github.com/City-of-Helsinki/kukkuu-ui/issues/669)) ([5b33e4e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5b33e4e399d53de4ea2b984e16d46d1b45ac8b17))

## [3.11.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.10.0...kukkuu-ui-v3.11.0) (2025-02-25)

### Features

- Hardcode CMS languages for faster language rendering in header ([1fc343d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1fc343df1fb06ac1c03a3083548973430cc09c3f))
- Use apollo client local storage cache persister ([c1569f5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c1569f5e1749a0a29e0849e44785966cc01db6cb))
- Use react-router Link in scope of RHHC ([4635583](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4635583038b38dcd80faac90b09e2559c2556ab0))

### Bug Fixes

- **csp:** Allow cms images ([2806516](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2806516d1e4278a51d8a92ef385a8d29b1565cec))
- **hotreload:** Use eslint-plugin-react-refresh, refactor code to comply ([8cd5d25](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8cd5d25b014b23b0d535bd4fb46b349dc61b6514))
- **sonarcloud:** Conditional render in JSX with {!!x && x}, not {x && x} ([36ce44f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/36ce44f77d68558ee42321bb19aaa44978115e26))
- **sonarcloud:** Fix removeSurroundingSlashes regex & test it works ([143851c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/143851c7daff51ba7916d5e0c097590fdcb167f3))
- **sonarcloud:** Show toast error when onClick navigation promise fails ([4a2ff2f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4a2ff2f533dc2caa719163b5114115a16e017586))

## [3.10.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.9.0...kukkuu-ui-v3.10.0) (2025-02-06)

### Features

- Add csp meta-tag ([cd13607](https://github.com/City-of-Helsinki/kukkuu-ui/commit/cd13607c02a3a83aaa06e781500946d5ec1d771c))
- Upgrade to Vite 6 & typescript 5.7, move icons & images to /public ([5ce9bec](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5ce9bec62b793b49fa8d2383e510225f4d5537dd))
- Use polling in docker development to enable hot reload ([913a425](https://github.com/City-of-Helsinki/kukkuu-ui/commit/913a42542ce37c5433f16fc4db0cdda942891009))

### Bug Fixes

- "yarn generate:graphql" by using CMS for notification query ([f4caed1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f4caed1638c8274596e79a64db8e99d761742d0c))
- Add digiaiiris.com to csp ([46fcf7a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/46fcf7a33e15708f6a0c4c6d8099263378a8813a))
- Browser tests in CI/CD pipeline by fixing polling interval/timeout ([10e65f0](https://github.com/City-of-Helsinki/kukkuu-ui/commit/10e65f046d44d93980c9d100b30a3625d9af845b))
- Browser tests, use existing project year 2020 as child's birthyear ([f7b6778](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f7b6778b66e479f17666b5ecdaff83dd16c32309))
- **config:** Admin ui url ([f7acbba](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f7acbba7802f8daf6ae2ea14033354de3d41056d))
- Consistency between pre-commit & non-pre-commit linting ([0d997dd](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0d997dd0482f90266327634a2fd5cd8e9ab1b0c5))
- Dart Sass @import/global built-in function deprecation warnings ([bef6e02](https://github.com/City-of-Helsinki/kukkuu-ui/commit/bef6e02520237982c534bbe4663f756c39f6d2a3))
- Dependabot issue [#140](https://github.com/City-of-Helsinki/kukkuu-ui/issues/140) i.e. cookie &lt;0.7.0 security vulnerability ([0d5dc6b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0d5dc6b194432474223e5ddfb63c78f27b6aed86))
- Deprecation warning, change react-transition-group → react-toastify ([1b50099](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1b50099fc725464687d5b9543663c4d6251ed048))
- Docker-compose.yml VITE_CMS_URI by //graphql → /graphql ([def2137](https://github.com/City-of-Helsinki/kukkuu-ui/commit/def21377fcb1d38f23600dbe482f521aee0b7a81))
- End time fallback value in zero duration should be the start time ([8ca4a2d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8ca4a2d2d4e2f02eaf13b44fb609f88d3d394371))
- Hero English description, living in Helsinki rather than born in ([464f084](https://github.com/City-of-Helsinki/kukkuu-ui/commit/464f084f22896352766b9c48c15056ad04e989ca))
- Husky pre-commit run vitest related with lint-staged ([d4f052a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d4f052a7a9db6bff7c713a2c40d4563e9b573967))
- Lint-staged should use format:code with max-warnings flag ([e05edfe](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e05edfe2bdf7c5023a2108fbe660adf577904b2e))
- **localdev:** Add localhost:_, 127.0.0.1:_ to CSP connect-src ([a374913](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a3749136fa530f7e3a134c747b28bac497e9cb79))
- Mobile navigation ([74c6a9c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/74c6a9c0efa0e3bf667628fc0a4e6de92d95b8d7))
- Mock warning in EditProfileModal.test.tsx by adding mock ([9d3d168](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9d3d168768e413db4ecb37887ee565e532a56682))
- Most warnings in Layout.test.tsx by matching apollo & MSW mocks ([c35da36](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c35da3636969346491c4536855a4af32ff80394d))
- Remove "resolutions" from package.json, update related packages ([af147bb](https://github.com/City-of-Helsinki/kukkuu-ui/commit/af147bb401634f3a447a17b2a4441b97e46dbb5f))
- Sass nested rule deprecation warnings by moving CSS parts ([ac2529e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ac2529e50de1438184c94285aac7b589e5cf63e8))
- Show "can't enrol" notification also with external ticket systems ([b6710fa](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b6710fa5b78d3f2d7b7ffefa80a033ada942e056))
- Show "can't enrol" notification in EventRedirect component ([60ff390](https://github.com/City-of-Helsinki/kukkuu-ui/commit/60ff390adfde44491b20cb816e08136ffae529a1))
- Some warnings in RegistrationForm.test.tsx ([e04fb68](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e04fb6845c012a3fa8fc0b33cb2cfd521f40348b))
- **time-utils:** Fix all dates and times to Helsinki timezone ([fa344c8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/fa344c879b7391656f122809b901839493f61718))
- Warning in AddNewChildFormModal.test.tsx by using Modal appElement ([f3b0df6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f3b0df6c6fa38058150526af306b67498d753cbf))
- Warning in EventOccurrence.test.tsx by not spreading `key` property ([47748b9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/47748b9ba6ac33d3d70794b72d6a95efabcd13f6))
- Warnings in Enrol.test.tsx by fixing mocks ([a492e1f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a492e1fb1dd6b7247664bf88b085439a673b5a4b))
- Warnings in EventIsEnrolled.test.tsx by matching mocks ([e50a856](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e50a85692f7e41d038769c90bfa9104f88f5f2a7))
- Warnings in EventOccurrenceList.test.tsx by using unique IDs ([53757c2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/53757c28a0bb4b6594f2fce05cad4d4e1a7336d2))
- Warnings in ProfileEvents.test.tsx by fixing mocks ([adc875a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/adc875a77af6c36bf5309f94a1fcea927896e0c9))
- Warnings in ProfileEventsList.test.tsx by fixing mocks ([1c608bc](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1c608bcd54e2be314902f508709917912a24005d))

## [3.9.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.8.1...kukkuu-ui-v3.9.0) (2024-11-26)

### Features

- Fix checking if event has any free passwords ([5c42e47](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5c42e47d5d883a15351a44f5ee015fcc218c2a0f))

### Bug Fixes

- "yarn lint" & "yarn typecheck" errors and warnings ([5a8ff91](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5a8ff91217366f9fe894d817482ee4a2d7aa7a9b))
- Env mode improvements ([b17fb64](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b17fb64d810c68fd1c294c8c23b06ced0e07e053))
- Env mode improvements ([45250c5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/45250c5d7a03d0b29578dfed02a495fea9a6d2a5))
- Hds 3.11 upgrade ([9f21c7a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9f21c7af3babc0d7f748c5043fba6d332f8f4e94))
- Remove console log ([45250c5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/45250c5d7a03d0b29578dfed02a495fea9a6d2a5))

## [3.8.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.8.0...kukkuu-ui-v3.8.1) (2024-11-11)

### Bug Fixes

- .env\* files by removing trailing comments that don't work ([08ecc9d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/08ecc9dc72ecfcce21efe74344e83d40ab150af7))
- Languages Українська → Українська мова, Davvisámi → Davvisámegiella ([4eb28fb](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4eb28fbe27e286a2af004cab5f48350f0e8e2598))

## [3.8.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.7.0...kukkuu-ui-v3.8.0) (2024-10-31)

### Features

- Add canonical URL as meta property to the Head ([4483f28](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4483f284cc9016ce33454b6940d04f147612551e))
- Add North Sámi & Ukrainian language PDFs to front page ([dca9c68](https://github.com/City-of-Helsinki/kukkuu-ui/commit/dca9c68319670eca3f326aa0c10ade284dcffd13))
- Add Tixly external ticket system ([7a1de36](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7a1de36ee26beed0cdff6100f7844f3b238048ed))
- Docker compose ([f4f3bb7](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f4f3bb7c22a593b180f529fa04c02410568be755))
- Logout idle user after timeout ([#591](https://github.com/City-of-Helsinki/kukkuu-ui/issues/591)) ([759c997](https://github.com/City-of-Helsinki/kukkuu-ui/commit/759c99723d856efdadf4c408e6f7c564069bd143))

### Bug Fixes

- Emove prefilled birthyear ([#587](https://github.com/City-of-Helsinki/kukkuu-ui/issues/587)) ([4110a64](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4110a644abe59f31f9308aa9b36ad8f3c7e98c7f))
- GenerateTestJwt should use configurated audience by default ([6faa4d8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6faa4d857bfc42f5c3ba5546dee11bdd87e92441))
- Helsinki profile url env var name ([381c7a3](https://github.com/City-of-Helsinki/kukkuu-ui/commit/381c7a31716d98eea68bdd1a7bc4c87e232dc271))
- Improve PageMeta's Helmet-rendering to include canonical and alternative urls ([0cff0ec](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0cff0ec94c62a67a947729d882a1741c6e6db276))
- Linter ([4c4dda4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4c4dda4764b210b0759f2e981a059519403b2635))
- Login improvements with hki profile link ([#585](https://github.com/City-of-Helsinki/kukkuu-ui/issues/585)) ([5a5d5b9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5a5d5b9fa08bb8195afca66dbe3fa16365b80a6d))
- Matomo configuration ([b56cb3e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b56cb3e8a1ba8e80a534677c25025ee2b40590df))
- Matomo vards to dockerfile ([2c68bc4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2c68bc4aa2e098d5eb610a1f73a42a1a8566b3cd))
- Navigation render without data fetched ([#590](https://github.com/City-of-Helsinki/kukkuu-ui/issues/590)) ([2aeb7c9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2aeb7c92e667db6b241114ee32341cfc3d042d28))
- New matomo configuration ([abd41c9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/abd41c9804c057d80b03e90db23023a1507ceb99))
- Page meta of the CMS pages ([13e85b8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/13e85b85d32fcac65198ee7019848b709aecb973))
- Remove needless ngingx rules ([1246de6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1246de6261aca1711322a906d179fe40123e00e1))
- Upgrade apollo client to fix navigation issues ([2623e5a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2623e5ae7b11272a7314c76b585cbafc63804728))

## [3.7.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.6.0...kukkuu-ui-v3.7.0) (2024-09-19)

### Features

- Add Sointi Jazz Orchestra logo to the partners' logos ([e0cb139](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e0cb1395d3efaa00ee63f1e13a83caa8fea25afc))

### Bug Fixes

- "Kultuurin" typo with "Kulttuurin" ([4523b98](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4523b980c04977b2991b06a954110c34c1ed179e))

## [3.6.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.5.0...kukkuu-ui-v3.6.0) (2024-09-03)

### Features

- Use new staging CMS url https://kukkuu.app-staging.hkih.hion.dev/ ([23301cb](https://github.com/City-of-Helsinki/kukkuu-ui/commit/23301cb63bbec91c4634906ea0e0b035afb7defa))

### Bug Fixes

- Browser tests ([a1baa74](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a1baa74e436767045f48b0f9ec3db3ea5aad2229))
- Update graphql schema ([7cd0428](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7cd0428693477a1f0bf9a125a510c50310ba0303))

## [3.5.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.4.0...kukkuu-ui-v3.5.0) (2024-07-05)

### Features

- Add required \* and explanation text to Modal & RegistrationForm ([eb985a0](https://github.com/City-of-Helsinki/kukkuu-ui/commit/eb985a0da33f34e5f9f2061ccde4c075486b27f3))

### Bug Fixes

- Make child name optional in child form ([d782481](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d782481a58320348b63037bcdf3ae591ea6d756c))
- Not eligible component external link ([ecbeff9](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ecbeff91a760627f50d6187169a67ee897ddaf96))

## [3.4.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.3.0...kukkuu-ui-v3.4.0) (2024-06-12)

### Features

- Make RegistrationForm's hasAcceptedCommunication checkbox opt-out ([463d33e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/463d33eb0ced35a6ae997c80b7b25e0abd2b8b3f))

### Bug Fixes

- Static routes and footer links ([#571](https://github.com/City-of-Helsinki/kukkuu-ui/issues/571)) ([45994a1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/45994a109058e120e1109e22449fbeddd75bc69e))

## [3.3.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.2.0...kukkuu-ui-v3.3.0) (2024-06-05)

### Features

- Renamed "has accepted marketing" to "has accepted communication" ([87d873d](https://github.com/City-of-Helsinki/kukkuu-ui/commit/87d873d8a620d18e7befdbb0fbfe7bf1ef7f492c))
- Use authorization flow and HDS login handler ([e055eac](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e055eac5d38838225a0de02ac2d50cbd25a96319))

### Bug Fixes

- Add color to hero background when image not given ([d41afb8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d41afb806aafd6771be11a9f942618d5224c177f))
- Add unauthorized translations ([2d7041f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2d7041f917a2d1b5a44207dd70e2849414a548a7))
- Body margin removed ([#561](https://github.com/City-of-Helsinki/kukkuu-ui/issues/561)) ([4954c82](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4954c82d31f8eea262826d0a6c6b1d24e9e68778))
- Child enrolment count should update when enrolled or unenrolled ([75e9e5e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/75e9e5e83722f2d34668c450ec605ec8cdc586f1))
- Children list should update from CRUD-operations ([c4a2a36](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c4a2a36b20477916af115f4e98298536c7e4bb18))
- Clear profile from redux when not authenticated ([882604f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/882604f5a5912936ae29cf93aa7474d30dcb88bc))
- Disable editing email field in registration form ([b5df22f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b5df22fdf451724ddec26f7975aa857cf5f803d8))
- Header and footer (partial) menu localized routing ([#564](https://github.com/City-of-Helsinki/kukkuu-ui/issues/564)) ([e111749](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e111749a83f87b51cf069be55c9efd42c91bea2c))
- Locale route navigate should use the location hash ([1dd7c92](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1dd7c92f5eab6e62dd27a8ec2c7fdcf5cbb4d4a8))
- Md editor and preview force light theme ([#568](https://github.com/City-of-Helsinki/kukkuu-ui/issues/568)) ([c6f94d6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c6f94d6930a8444a5548e3f761eb8338ac49000b))
- Mobile view should show the back button ([8ec445e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8ec445e0da056bbee2bfaf98c1bd245e75a54d84))
- Profile fetcher is fully called even in error situations ([7ae9c02](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7ae9c02e175cd26e80dd1b4f63c12c4bb4176fe7))
- Profile page redirects to home when no registrated user ([2951df6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2951df671902776255d904acf1c2eb58045539a8))
- Profile provider should not reload when tokens are renewed ([012ee06](https://github.com/City-of-Helsinki/kukkuu-ui/commit/012ee069f2845fcaff0a5f87c5d8c5fa85738f76))
- Registration before authentication flow ([5ed3149](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5ed314999edbe865ea4f8e23bfedef57f8a89cda))
- Remove profile from redux persistor ([ea20d8e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ea20d8e0a5f9766caf0d759d027231e6626e2567))
- Token renewal reloaded page when user had no profile ([6e88a0c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/6e88a0cf4e36b66f4688067b51a5d24d869c1b92))

## [3.2.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.1.1...kukkuu-ui-v3.2.0) (2024-03-27)

### Features

- Add "has accepted marketing" -field to the edit my profile form ([613129b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/613129b5fc8c62aa13395b044f64ab08d09054a8))
- Add a manage subscriptions route to manage marketing subscriptions ([d884053](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d8840536348111d2ea3bfd0952752456e6039164))
- Add the "has accepted marketing checkbox to registration form ([5b1e99b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5b1e99b0370ba38c51d3b8473188502124229c94))

### Bug Fixes

- Add missing page not found handler for pages under profile-path ([950c669](https://github.com/City-of-Helsinki/kukkuu-ui/commit/950c669b485589e4b5a223896ac3afefb9911703))
- **auth:** Add unauthorized-route for users without login information ([0a8d024](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0a8d024ec3a621f7338ed367e83fba8d03bd382f))
- Kids events search links ([#543](https://github.com/City-of-Helsinki/kukkuu-ui/issues/543)) ([c31d251](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c31d251ed93868ef895f9e21f990c6c5b9a9bbab))
- Show a toast of successfull edit of "my profile" form ([4661e76](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4661e763d49fe9d7f3538001cfee602fde64cd43))
- Verification checkbox of the home preliminary form ([90f19fa](https://github.com/City-of-Helsinki/kukkuu-ui/commit/90f19fa45b8009ab8764044e56997e54282e0cca))

## [3.1.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.1.0...kukkuu-ui-v3.1.1) (2024-03-14)

### Bug Fixes

- Correct a compound word ([c3d17dd](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c3d17dd05c74606ce4b4d37781e6ebcce156e098))
- Logos and translations ([#539](https://github.com/City-of-Helsinki/kukkuu-ui/issues/539)) ([7bbc71c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7bbc71c222f913f86fe3f309e516e87a48ebd99d))
- Text correction on the frontpage ([56f87f5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/56f87f566b66e53457d408e656a4f9ccc6884b32))

## [3.1.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v3.0.0...kukkuu-ui-v3.1.0) (2024-02-29)

### Features

- Send the email update verification token to the new email ([2aea1e2](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2aea1e28f740838a795a939b120b6e9e83ab510a))
- Update my email form ([2244c21](https://github.com/City-of-Helsinki/kukkuu-ui/commit/2244c21ed3a9723ef08ef22caa3252c754c7ef06))
- Verification tokens for an email update ([f9bcdd4](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f9bcdd4cac845eeabf0b8b8a8fbb44191976088d))

### Bug Fixes

- Enrollements count ([#534](https://github.com/City-of-Helsinki/kukkuu-ui/issues/534)) ([8f51b96](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8f51b967e18549a80d32a09820b6fba121ae470f))
- Graphql codegen generated 2 types with same name ([836d9a8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/836d9a8f9e2f0c0e0350359b06c5c700895452d0))
- Helper text in the formik text input component ([9088549](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9088549363ccbcb8cb90d309c04c7ab9946a103b))
- Invite link and notification ([#529](https://github.com/City-of-Helsinki/kukkuu-ui/issues/529)) ([1ca21b5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1ca21b578a7baf3783af55e6c318b590b300986b))
- Languages focus on load removed ([#527](https://github.com/City-of-Helsinki/kukkuu-ui/issues/527)) ([ac4e5b5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ac4e5b540e10e4c6e46341de441aca02e6f877c0))
- Removed console log ([#530](https://github.com/City-of-Helsinki/kukkuu-ui/issues/530)) ([d9ff08b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d9ff08b0fe82e58e277e50e1b6b71a6031a180a7))

## [3.0.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v2.1.1...kukkuu-ui-v3.0.0) (2024-02-01)

### Features

- Children has only 1 name field and birthyear instead of date ([ac5c9ae](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ac5c9ae97a9d3da19dd0bacc29ca2e82bc294403))
- Convert to HDS v3 breakpoints & container widths, not all ([101ca43](https://github.com/City-of-Helsinki/kukkuu-ui/commit/101ca43438413cf7c41e1f6fc2af0219621e2bb7))
- Make UserNavigation use HDS v3 ([fe16447](https://github.com/City-of-Helsinki/kukkuu-ui/commit/fe16447c504ba7d08ad778fb9a9676447ca8e251))
- Use HDS v3 Footer component for footer ([dee4964](https://github.com/City-of-Helsinki/kukkuu-ui/commit/dee4964440155af5932525a1b81a14599ad03bbd))
- Use HDS v3.3.0 release's HDS Favicon kit, remove old favicons ([9c21a58](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9c21a58a45cc013b05c00c15341f232f10f5e847))

### Bug Fixes

- **cookies:** Set cookie domain to hostname (e.g. kummilapset.hel.fi) ([e432eee](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e432eee3d8a657b3a623d223671e9569706f0315))
- Fix delete child button's underline style ([5e93cb0](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5e93cb08b330bc04764a0173a59b0a77092b6b17))
- **header:** Make user dropdown items look more like before HDS v3 ([fa3950c](https://github.com/City-of-Helsinki/kukkuu-ui/commit/fa3950c28b37a51a4c7a42141906dccfe4777a9b))
- Hide header action bar items' labels on mobile (i.e. below small) ([d8377d1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d8377d15f862a8a2d963372f29be5f75eb401fb2))
- Remove "as unknown as" type unsafe cast, fix useRHHCConfig ([63edab8](https://github.com/City-of-Helsinki/kukkuu-ui/commit/63edab87940c454b5a329955b4ec13361e2417c2))
- Remove unused icons, replace similar icons with HDS v3 icons ([21337d5](https://github.com/City-of-Helsinki/kukkuu-ui/commit/21337d531fbeaee26ab33ede5120e8be74760dfa))
- Running generate:graphql, replace REACT_APP_API_URI -&gt; VITE_API_URI ([4448a65](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4448a65ad9d507f3f33af30ed1a203d648e2de68))
- Update Helsinki partner logo URLs ([5dc58be](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5dc58bedb12dddcf573f312daee4c029207eb89a))
- Update snapshots & fix tests ([5bd0c3e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5bd0c3ecb8edff1f2061be47385651a4879727fb))
- Update UI to match API child name & birthyear changes (KK-1023) ([#523](https://github.com/City-of-Helsinki/kukkuu-ui/issues/523)) ([22182fe](https://github.com/City-of-Helsinki/kukkuu-ui/commit/22182fe3991057eb6ced9ca8e21521cd1152498d))
- Upgrade to HDS v3.4 & RHHC using it, fix clicking header's buttons ([d1502f1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d1502f1ec2619d96aa7a1d22a66e4ba9df10e6b4))
- Use official SVG JAES logos from jaes.fi ([591b949](https://github.com/City-of-Helsinki/kukkuu-ui/commit/591b949437adfae801a8828ad75ee25157476686))

### Miscellaneous Chores

- Release 3.0.0 ([91f932f](https://github.com/City-of-Helsinki/kukkuu-ui/commit/91f932fabbea5869e758d9832736e17301622116))

## [2.1.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v2.1.0...kukkuu-ui-v2.1.1) (2024-01-05)

### Bug Fixes

- Registration form preferred language type ([0323203](https://github.com/City-of-Helsinki/kukkuu-ui/commit/03232035ad0b978c132ff74b6103e58d07ab42ed))

## [2.1.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v2.0.1...kukkuu-ui-v2.1.0) (2023-12-22)

### Features

- Show "No free ticket system passwords" error & labels ([145e369](https://github.com/City-of-Helsinki/kukkuu-ui/commit/145e3696159fdef2f8ddb27fd52785f70d3ffaaa))

### Bug Fixes

- Fix "yarn generate:graphql" by using graphql-codegen ([4ea1fea](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4ea1fea06e1b34b7825bcfa65036a60db78a27d6))
- Set correct background color behind hero image's lower grey part ([7deecab](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7deecab2b1f16888cddd978aa11a4aeffded56a9))
- Use https instead of http in partner links, fix security warning ([aedceab](https://github.com/City-of-Helsinki/kukkuu-ui/commit/aedceab504a3c79c892c652980a0c14eea4a0d5e))

## [2.0.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v2.0.0...kukkuu-ui-v2.0.1) (2023-12-11)

### Bug Fixes

- Front page info links to brochure pdf's ([f429f17](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f429f1786b66f4921b3dfc93e7b6a5af310d66f7))

## [2.0.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v1.14.1...kukkuu-ui-v2.0.0) (2023-10-30)

### ⚠ BREAKING CHANGES

- **vite:** replace the CRA with the Vite
- **router:** migrate to router provider
- migrate to react-router v6

### Features

- Cookie consent ([#497](https://github.com/City-of-Helsinki/kukkuu-ui/issues/497)) ([b346a42](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b346a42af4caacf557ae4609722c2d7ae4d535b9))
- Cookie consent page ([#503](https://github.com/City-of-Helsinki/kukkuu-ui/issues/503)) ([1f6f496](https://github.com/City-of-Helsinki/kukkuu-ui/commit/1f6f496e4fde4fd353bf6e82675dfe0b99baad0a))
- **vite:** Replace the CRA with the Vite ([8c130a1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/8c130a12fc59069ffa7b5c6861b82fc9eb1ccf37))

### Bug Fixes

- **cms:** Headless cms page route ([bf9d7b6](https://github.com/City-of-Helsinki/kukkuu-ui/commit/bf9d7b6855f700ca1acc6773e6f1cfe7356c573f))
- **dockerfile:** Development environment launching ([4c67fdd](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4c67fdd557b64563dafe94e70827c2c6458e232c))
- Enrol page cancel url ([9354e58](https://github.com/City-of-Helsinki/kukkuu-ui/commit/9354e5868cc4adcf277fb66181af46ff0e56b6b7))
- Formik dropdown component in mobile view mode ([b5807ba](https://github.com/City-of-Helsinki/kukkuu-ui/commit/b5807ba14a1ecd3216cf37237243eb6acdaeaada))
- Language sync ([e8efc16](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e8efc1641044f51eeb9633d4355c5d67a3aac7bc))
- Linter warnings ([f057331](https://github.com/City-of-Helsinki/kukkuu-ui/commit/f0573313ccb4c5297fec9b9345ec55d1b3a3b2df))
- Linter warnings and errors ([5993199](https://github.com/City-of-Helsinki/kukkuu-ui/commit/5993199ca5f5a4baed33da6a40a8273dce629084))
- Navigation confirm prompt ([be7857e](https://github.com/City-of-Helsinki/kukkuu-ui/commit/be7857e3982b6e479194ebf187fb272d107660f0))
- **navigation:** Language change ([e40d304](https://github.com/City-of-Helsinki/kukkuu-ui/commit/e40d3046d031da5b110eef496288d5a6368e45d3))
- **routes:** React-router can have only route-components as children ([c95f86a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/c95f86a202b2ebcad78b3273219bc3678224b38d))
- Sass-path needs to be absolute in the latest version of sass ([ccf4efa](https://github.com/City-of-Helsinki/kukkuu-ui/commit/ccf4efa5081787df0e5209a7730eb92aae01a6d1))
- **vite:** Linter issues ([a38596a](https://github.com/City-of-Helsinki/kukkuu-ui/commit/a38596aba2977c4ac0a778f5257182d7379b6857))

### Code Refactoring

- Migrate to react-router v6 ([0d08dd1](https://github.com/City-of-Helsinki/kukkuu-ui/commit/0d08dd18e45d06d6c2826ec3de0b5869a5d148c9))
- **router:** Migrate to router provider ([42e8db0](https://github.com/City-of-Helsinki/kukkuu-ui/commit/42e8db0e4f0d85412a8c307b55dc4f1ea578444b))

## [1.14.1](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v1.14.0...kukkuu-ui-v1.14.1) (2023-08-31)

### Bug Fixes

- **dockerfile:** Add VITE_ADMIN_TICKET_VALIDATION_URL argument ([7642b17](https://github.com/City-of-Helsinki/kukkuu-ui/commit/7642b17eeae2226df085b29774b26b32789a65e4))

## [1.14.0](https://github.com/City-of-Helsinki/kukkuu-ui/compare/kukkuu-ui-v1.13.1...kukkuu-ui-v1.14.0) (2023-08-31)

### Features

- **logos:** Add Tiedemuseo Liekki & update Hotelli- ja ravintolamuseo ([4d4bfee](https://github.com/City-of-Helsinki/kukkuu-ui/commit/4d4bfeea410419598b14643d7e13445df79484d2))

### Bug Fixes

- Dockerfile base on ubi image DEVOPS-560 ([#486](https://github.com/City-of-Helsinki/kukkuu-ui/issues/486)) ([d9b119b](https://github.com/City-of-Helsinki/kukkuu-ui/commit/d9b119be6ef8a64c18aeed3a2b593222de11fbea))

## 0.1.2 (February 6th, 2020)

Special thanks to [@hugovk](https://github.com/hugovk) for the first contributions from outside our team!

### Added

- [#154](https://github.com/City-of-Helsinki/kukkuu-ui/pull/154) Add usage analytics (Matomo)

### Changed

- [#153](https://github.com/City-of-Helsinki/kukkuu-ui/pull/153) Use fully qualified url for og:image and twitter:image
- [#145](https://github.com/City-of-Helsinki/kukkuu-ui/pull/145) Sudo is no longer required in Travis
- [#150](https://github.com/City-of-Helsinki/kukkuu-ui/pull/150) Submit button should always be clickable
- [#143](https://github.com/City-of-Helsinki/kukkuu-ui/pull/143) Simplify and improve English translation

### Fixed

- [#139](https://github.com/City-of-Helsinki/kukkuu-ui/pull/139) Prevent horizontal scrolling/overflow on mobile
- [#154](https://github.com/City-of-Helsinki/kukkuu-ui/pull/154) Accessibility issue with dropdown menu

## 0.1.1 (January 29th, 2020)

### Changed

- [#135](https://github.com/City-of-Helsinki/kukkuu-ui/pull/135) Reduce download size by running logo pngs through TinyPNG
- [#137](https://github.com/City-of-Helsinki/kukkuu-ui/pull/137) Ensure that users with profile cannot register again

## 0.1.0 (January 29th, 2020)

- Initial public release
- Users can sign their children up for the service
