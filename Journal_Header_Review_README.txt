Journal of His Faithfulness - Title bar and Review presets

This is an ADD-ON to the previously supplied Journal_of_His_Faithfulness_Upgrade_v2.zip. If you have not installed that upgrade, install it first, then this add-on.

1. Export a JSON backup from your journal before modifying files.
2. Extract this ZIP and copy header_review_upgrade.js and Install-Journal-Header-Review.ps1 into your existing Journal-RoHF folder.
3. In PowerShell in that folder, run:
   powershell -ExecutionPolicy Bypass -File .\Install-Journal-Header-Review.ps1
4. Upload index.html and header_review_upgrade.js to the GitHub Pages publishing folder.
5. Reload your journal. Do not clear site storage; it may contain local entries.

Changes: removes 'Personal Journal'; places one context-sensitive Save button in the main title bar between the title and sync status; adds Review presets for This Quarter, This Year, Last Quarter, Last Year. Quarter means calendar quarter (Jan-Mar, Apr-Jun, Jul-Sep, Oct-Dec). The preset updates the date range and runs the existing Review filter.

Existing journal entries and OneDrive configuration are not intentionally changed. Test a sample save on Today, Morning, and Distress before relying on it. This add-on was syntax checked but not tested in your live deployment.
