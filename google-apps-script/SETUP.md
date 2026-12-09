# Connect RSVP & Wishes to Google Sheets

Sheet: https://docs.google.com/spreadsheets/d/1y0QY5y2V7RDs7bCrtzwH9v4mPbilKNIPiaCXLWfcgUg/edit

1. Open the sheet (signed in with the Google account that owns it).
2. **Extensions → Apps Script**.
3. Delete everything in `Code.gs` and paste the full contents of `google-apps-script/code.gs`. Click **Save**.
4. **Deploy → New deployment** → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then **Authorize access** and allow it (on "Google hasn't verified this app" choose *Advanced → Go to project*).
6. Copy the **Web app URL** (ends in `/exec`).
7. Paste it into `src/config/wedding.ts` → `formsScriptUrl`.
8. Rebuild / redeploy the website.

The `RSVP` and `WISH` tabs, with headers, are created automatically the first time someone submits.

## Test

- Open `<your /exec URL>?action=wishes` in a browser: you should see `{"ok":true,"wishes":[]}`.
- Submit an RSVP and a wish on the site; new rows should appear in the sheet.

## Changing the script later

**Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy.**
This keeps the same URL. ("New deployment" creates a different URL that you would have to paste again.)
