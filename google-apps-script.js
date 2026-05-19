const SHEET_NAME = "Enquiries";

function doPost(e) {
  const sheet = getSheet();
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.name || "",
    data.email || "",
    asSheetText(data.mobile),
    data.state || "",
    data.city || "",
    data.passingYear || "",
    data.consent || "",
    data.source || "",
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function asSheetText(value) {
  if (!value) {
    return "";
  }

  const text = String(value);
  return text.startsWith("'") ? text : `'${text}`;
}

function getSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Submitted At",
      "Name",
      "Email",
      "Mobile Number",
      "State",
      "City",
      "Passing Year",
      "Consent",
      "Source",
    ]);
  }

  return sheet;
}
