# Connect all website forms to your Google Sheet

One Apps Script web app receives all three forms. Setup creates the tabs, their headers and the private **Website Career CVs** Drive folder.

| Website form | Google Sheet tab | What is saved |
| --- | --- | --- |
| Contact enquiry | Contact Enquiries | Enquiry type, organisation when supplied, name, email, area of interest and message |
| Donation callback | Donation Requests | Programme ID, programme name, donor name and phone number |
| Career application | Career Applications | Name, email, phone number, position, original PDF filename and a link to the CV in Drive |

Every row includes a submission ID and UTC timestamp. Retrying an unchanged submission keeps the same ID so the script can recognise a row it has already saved.

## Set up your spreadsheet

1. Open your existing Google Sheet and choose **Extensions → Apps Script**. Paste the full contents of [website-forms-google-sheets.gs](../scripts/website-forms-google-sheets.gs) into a script file and save. If you added the earlier contact-only script to this project, replace its code so the project has one `doPost` function. [Open Apps Script from Google Sheets](https://developers.google.com/apps-script/guides/sheets)
2. Select **setupWebsiteForms** in the Apps Script toolbar and click **Run**. Approve the Google Sheets and Drive permissions. Open **Project Settings → Script properties** and copy the value of `WEBSITE_FORMS_TOKEN`. The setup creates all three tabs. If a tab with that name already contains unrelated data, rename it and run setup again. [Manage Apps Script properties](https://developers.google.com/apps-script/guides/properties#manage_script_properties_manually)
3. In Apps Script, select **Deploy → New deployment → Web app**. Choose **Execute as → Me** and **Who has access → Anyone**, then click **Deploy**. Copy the web app URL ending in `/exec`, add `#`, and paste the token value from step 2 after it. [Deploy an Apps Script web app](https://developers.google.com/apps-script/guides/web#deploy_a_script_as_a_web_app)
4. In your Vercel project, go to **Settings → Environment Variables** and add one **Production** variable named `GOOGLE_SHEETS_WEB_APP_URL`. Paste the complete URL, including `#` and the suffix, as its value and mark it sensitive. Deploy the updated website. [Manage Vercel environment variables](https://vercel.com/docs/environment-variables/managing-environment-variables)
5. Submit sample details through **Contact**, a **Donate** callback on a funding programme, and **Careers** with a sample PDF. Check the matching row in each tab and open the test CV link from an account that has permission to see the Drive folder.

The website keeps the URL and suffix server-side. Keep the spreadsheet restricted to the staff who need the form data and share the CV folder with the hiring team as needed.

Use a production build to test delivery from all three forms locally. Put the complete URL in `.env.local` in quotes so the `#` suffix is included, then run `npm run build` and `npm start`. With `npm run dev`, donation callbacks and job applications continue to use local sample storage.

If you edit the script after it goes live, use **Deploy → Manage deployments → Edit → New version** to publish the changes under the existing URL. [Manage Apps Script deployments](https://developers.google.com/apps-script/concepts/deployments)
