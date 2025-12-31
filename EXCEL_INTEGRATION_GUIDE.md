# How to Connect Your Form to Excel (Google Sheets)

Since your website is running on the frontend, the best way to save data to an Excel-like format is using **Google Sheets**. You can then download this as an Excel file anytime.

### Step 1: Create the Sheet
1. Go to [Google Sheets](https://sheets.google.com) and create a new sheet.
2. Name it **"Final Touch Leads"**.
3. In the first row, add these headers in exact order:
   `timestamp`, `name`, `whatsapp`, `grade`, `subject`, `place`, `stage`

### Step 2: Add the Code
1. In the Google Sheet, go to **Extensions** > **Apps Script**.
2. Delete any code there and paste this:

```javascript
/* GOOGLE SHEETS WEBHOOK CODE */
var SHEET_NAME = "Sheet1";

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var doc = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = doc.getSheetByName(SHEET_NAME);

    var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    var nextRow = sheet.getLastRow() + 1;

    var newRow = headers.map(function(header) {
      if (header === 'timestamp') return new Date();
      return e.parameter[header] || '';
    });

    sheet.getRange(nextRow, 1, 1, newRow.length).setValues([newRow]);

    return ContentService
      .createTextOutput(JSON.stringify({ "result": "success", "row": nextRow }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  catch (e) {
    return ContentService
      .createTextOutput(JSON.stringify({ "result": "error", "error": e }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  finally {
    lock.releaseLock();
  }
}
```

### Step 3: Deploy
1. Click **Deploy** > **New deployment**.
2. Select type: **Web app**.
3. Description: "Final Touch Form".
4. Execute as: **Me**.
5. Who has access: **Anyone** (Important!).
6. Click **Deploy**.
7. Copy the **Web App URL**.

### Step 4: Connect to React
1. Open `src/components/BookingModal.jsx`.
2. Replace `const SCRIPT_URL = ""` with your copied URL.
   Example: `const SCRIPT_URL = "https://script.google.com/macros/s/AKfycb.../exec";`
3. Save and test! All data will now appear in your Sheet.
