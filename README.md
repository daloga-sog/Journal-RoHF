# Daybook v2: upgraded PWA

## What changed
- Persistent Microsoft sign-in via MSAL browser localStorage cache. The app tries silent token renewal; interactive login is sometimes required.
- Automatic sync attempt on launch, save, browser reconnection, and when the app becomes visible. Manual Sync now remains available.
- Local-first journaling, date-range review, search, JSON backup/import.
- Three-way conflict detection: local vs last-synced baseline vs cloud. Conflicts stop sync rather than overwriting.
- Sync status: green synced, yellow pending/offline, red action needed.

## Updating an existing Daybook deployment
1. **Before updating**, open the old Daybook at its original URL and use Settings > Export backup. Keep the backup somewhere safe.
2. Replace the old hosted files with the contents of this `daybook` folder, keeping the same website URL (same origin and path). Do not upload backup JSON or journal entries to GitHub.
3. Reload the website. If local entries are missing, use Settings > Import JSON backup.
4. Your previously registered SPA redirect URI must match the app's exact URL.
5. In Settings enter your existing **Application (client) ID** and click Connect Microsoft.
6. After successful sign-in and sync, check OneDrive `Apps/<app registration name>` for dated JSON files. Test with non-sensitive entries first.

## Windows local test
In the folder run `python -m http.server 8000` then visit `http://localhost:8000/`. Use a Python installation or another local static HTTP server.

## Android
Host the files over HTTPS (for example GitHub Pages), open the site in Android Chrome and choose Install app. Use the same URL on Windows.

## Notes and limitations
- A Microsoft Entra app registration supporting personal Microsoft accounts and delegated `Files.ReadWrite.AppFolder` permission is required. A personal Microsoft account without an Entra directory cannot register the app until directory access is obtained.
- MSAL Browser v2.35.0 is loaded from Microsoft's CDN when connecting. First-time sign-in needs internet. For production, self-host a reviewed MSAL build.
- Tokens in browser localStorage improve persistence but increase exposure on a shared/compromised device. Use a private trusted device.
- Local entries in localStorage are **not encrypted** and can be lost if browser data is cleared. Export backups regularly. OneDrive entries are not end-to-end encrypted by this app.
- Auto sync is best-effort while the app is open and online; it is **not background sync while closed**.
- Conflict resolution is manual: export backups from both devices, reconcile the entry, and import into a clean copy if needed.
- If Graph rejects conditional upload headers on your account, sync will report an error instead of silently overwriting.
- This package was syntax-checked, but Microsoft account authentication and live Graph syncing have not been end-to-end tested with your tenant.

## References
https://learn.microsoft.com/en-us/entra/msal/javascript/browser/cdn-usage
https://learn.microsoft.com/en-us/entra/msal/javascript/browser/caching
https://learn.microsoft.com/en-us/graph/onedrive-sharepoint-appfolder
