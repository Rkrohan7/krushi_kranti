# Connect distributor applications to Google Sheets

The website's distributor application writes to a private Google Sheet through
a Google Apps Script web app. No Google account credentials belong in the
website.

## Set up the response sheet

1. Sign in to the Google account that should own the applications and create a
   new Google Sheet.
2. In that sheet, choose **Extensions → Apps Script**.
3. Replace the editor contents with [`google-apps-script/Code.gs`](./google-apps-script/Code.gs)
   and save the project.
4. Choose **Deploy → New deployment → Web app**.
   - **Execute as:** Me
   - **Who has access:** Anyone
5. Deploy, approve Google's permission prompt, and copy the web app URL ending
   in `/exec`. The script creates the **Distributor Applications** tab and
   header row when it receives the first valid application.

The web app needs public access so website visitors can submit applications.
Keep the spreadsheet itself private; only share it with people who should review
distributor applications. The form includes a hidden bot-trap field, validates
required answers on the website and again in Apps Script, and stores submitted
values as plain text rather than spreadsheet formulas.

## Connect the website

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_GOOGLE_APPS_SCRIPT_URL` to your `/exec` URL, for example:

   ```text
   VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
   ```

3. Restart the Vite development server (`npm run dev`). For a hosted website,
   add the same environment variable to the hosting provider's build settings
   and rebuild/redeploy the site.
4. Submit a test application and confirm a row appears in the sheet before
   sharing the website.

If the form says it is not connected, the URL is missing from the site build.
If you change the Apps Script code after deployment, create a new version from
**Deploy → Manage deployments → Edit → New version**.
