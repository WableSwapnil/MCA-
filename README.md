# ITM MCA Landing Page

Static responsive landing page with an enquiry form.

## Files

- `index.html` - landing page markup
- `styles.css` - responsive desktop and mobile styling
- `script.js` - form validation, state/city dropdowns, and Google Sheet submission
- `google-apps-script.js` - Google Apps Script handler for Sheet capture

## Connect Google Sheets

1. Create a Google Sheet.
2. Open `Extensions > Apps Script`.
3. Paste the contents of `google-apps-script.js`.
4. Deploy as `Web app`.
5. Set access to `Anyone`.
6. Copy the Web App URL.
7. Paste it into `script.js`:

```js
const GOOGLE_SCRIPT_URL = "YOUR_WEB_APP_URL_HERE";
```

Submissions will be added to a sheet tab named `Enquiries`.

## Preview

Open `index.html` directly in a browser, or run a local server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173/index.html`.
