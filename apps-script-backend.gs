/**
 * Sarjet Al-Amana — menu backend
 * ------------------------------------------------------------
 * Paste this into Extensions > Apps Script on your Google Sheet,
 * then deploy it as a Web App (see README.md for step-by-step).
 *
 * Expected sheet layout (first row = header):
 *   Category | Item | Price
 *
 * doGet  -> returns the whole menu as JSON, grouped by category,
 *           in the shape menu.html / admin.html expect:
 *           [ { cat: "...", items: [ ["name", price], ... ] }, ... ]
 *
 * doPost -> receives that same JSON shape and rewrites the sheet.
 */

const SHEET_NAME = "Sheet1";

function doGet(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const rows = sheet.getDataRange().getValues();
  rows.shift(); // drop header row

  const grouped = {};
  const order = [];
  rows.forEach(row => {
    const [cat, item, price] = row;
    if (!cat || !item) return;
    if (!grouped[cat]) { grouped[cat] = []; order.push(cat); }
    grouped[cat].push([item, Number(price) || 0]);
  });

  const result = order.map(cat => ({ cat, items: grouped[cat] }));
  return ContentService
    .createTextOutput(JSON.stringify(result))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const data = JSON.parse(e.postData.contents); // [{cat, items:[[name, price], ...]}, ...]

  sheet.clearContents();
  sheet.appendRow(["Category", "Item", "Price"]);

  data.forEach(group => {
    group.items.forEach(item => {
      sheet.appendRow([group.cat, item[0], item[1]]);
    });
  });

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
