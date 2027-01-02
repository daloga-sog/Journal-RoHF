Journal of His Faithfulness upgrade

IMPORTANT: Export your journal backup from Settings BEFORE updating. Keep a copy off your browser.

1. Extract this ZIP.
2. Copy Install-Journal-Faithfulness-Upgrade.ps1, layout_upgrade.js, icon-192.png and icon-512.png into your existing Journal-RoHF folder (alongside app.js and index.html).
3. Open PowerShell in that folder and run:
   powershell -ExecutionPolicy Bypass -File .\Install-Journal-Faithfulness-Upgrade.ps1
4. Upload the modified index.html, manifest.webmanifest and new layout_upgrade.js, icon-192.png, icon-512.png to the root of the GitHub Pages publishing branch. Keep the existing other files.
5. Refresh https://daloga-sog.github.io/Journal-RoHF/ on Windows and Android. For the new Android icon, you may need to remove and reinstall the home-screen shortcut after exporting backups; do NOT clear site data.

Time to Sleep is saved with the evening's date. Time Up is saved with the following morning's date. "Time at Sleep" is the elapsed time between those entries, shown in decimal hours rounded to the nearest tenth (for example, 7 hr 45 min = 7.8 hours). Bedtimes before noon are interpreted as after midnight. Missing times show a prompt rather than a fabricated result.

Review now presents the five-level day format and the new fields. Older entries from a different rating scale cannot be interpreted reliably.

This update is an overlay for the existing Journal-RoHF app and has not been end-to-end tested with your exact GitHub deployment or OneDrive account. Test with sample entries on both devices before relying on it. New fields are included in the existing JSON sync via the app's fields array; unresolved sync conflicts must still be handled manually.

Visual in this file was generated with Microsoft Copilot.
