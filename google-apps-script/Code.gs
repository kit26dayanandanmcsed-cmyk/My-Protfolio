/**
 * Google Apps Script — Portfolio Contact Form -> Google Sheets
 *
 * Setup (takes ~30 seconds):
 * 1. Open your Google Sheet:
 *    https://docs.google.com/spreadsheets/d/13k0ATJSXC0aWbu8gH1ziLlVNJEUDmUiItFs3EGxBCEU/edit
 * 2. Click Extensions -> Apps Script
 * 3. Replace the default code with this entire file and Save
 * 4. Click Deploy -> New deployment -> Type: Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste it into `.env` as:
 *    VITE_CONTACT_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/YOUR_ID/exec
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Sheet1');
    var payload = JSON.parse(e.postData.contents);

    sheet.appendRow([
      payload.timestamp || new Date().toISOString(),
      payload.name || '',
      payload.email || '',
      payload.message || '',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
