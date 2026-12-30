# Séance for Home Assistant

A cinematic frosted-glass theme for Home Assistant, with no external fonts or resources.

*Séance* is French for a film screening.

- The same floating bottom bar on every page, on phones
- Matching settings pages, menus and dialogs
- Thumb gestures: swiping right from anywhere opens the sidebar or goes back
- Frosted-glass sign-in page, with an optional background image
- Large iOS-style switches

## Installation

1. Open **Settings > Marketplace > Add from link** (HACS before Home Assistant 2026.11) and enter `Nino763/home-assistant-seance`.
2. Install **Séance**, then restart Home Assistant.
3. Open **Settings > Devices & services > Add integration > Séance**, and pick a background image if wanted.
4. Select the **Séance** theme in the user profile, then close and reopen the app.

[card-mod](https://github.com/thomasloven/lovelace-card-mod) is recommended for the tabs and the sidebar.

## Settings

The background image and gesture sensitivity can be changed from the integration's gear icon, without a restart. The image is visible to anyone who opens the sign-in page.

**Séance légère** is the same theme without blur, for slow devices.

## Compatibility

Tested with Home Assistant 2026.12.4 and card-mod 4.2.1 in Chromium.

The sign-in process itself is not modified: only a stylesheet is added to the page. If this fails at startup, the original page is served. Removing the integration restores everything.

---

Independent project, not affiliated with Home Assistant.
