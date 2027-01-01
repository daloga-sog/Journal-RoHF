# Daybook: Personal Journaling PWA

## Run locally on Windows
1. Unzip this package.
2. Open a terminal in the `journal_starter` folder.
3. Run `py -m http.server 8000` (or `python -m http.server 8000`).
4. Visit `http://localhost:8000` in Edge or Chrome.
5. Write an entry and select **Save entry**. The entry is stored in this browser only until synced.

## Use on Android and install as an app
Publish the folder on an HTTPS static host, for example GitHub Pages or Azure Static Web Apps. Visit that HTTPS address on Android Chrome and choose **Install app** or **Add to Home screen**. In Windows Edge, use the browser's **Install this site as an app** option. Browser installation needs HTTPS or localhost.

## Connect personal OneDrive
1. Register an application in Microsoft Entra's App registrations portal, selecting **Personal Microsoft accounts only** as supported account type. (Availability of app registration may depend on your account and tenant access.)
2. Add a **Single-page application** redirect URI that EXACTLY matches your hosted application's URL, including trailing slash, e.g. `https://example.github.io/daybook/`. For local testing also add `http://localhost:8000/`.
3. Under Microsoft Graph delegated permissions, add `Files.ReadWrite.AppFolder`.
4. Copy the **Application (client) ID** into Settings, click **Connect Microsoft account**, and approve consent.
5. Click **Sync now** on each device to exchange dated entries. Sync is manual, not automatic.

**Important:** Microsoft authentication requires online access. This starter loads MSAL Browser from jsDelivr on first connection; for production, bundle and pin that dependency locally. The app caches its own files for offline use but the sign-in library and OneDrive sync require network access. Never put a client secret in a browser app.

## Data and privacy
- Local entries use browser `localStorage`, which is NOT encrypted and can be deleted when clearing site data. Back up regularly.
- Cloud entries are JSON files named `YYYY-MM-DD.json` in the application's OneDrive app folder. They are not end-to-end encrypted by this app.
- A cloud sync stops on mismatched entries for the same date rather than silently overwriting either copy. Export both backups and resolve manually.
- This is a starter, not a hardened production journal. Do not store highly sensitive information until you are satisfied with security and backup practices.
- The app uses local calendar dates, not UTC, for journal dates.

## Official references
- https://learn.microsoft.com/en-us/graph/onedrive-sharepoint-appfolder
- https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri
- https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
