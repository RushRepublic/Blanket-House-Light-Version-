// Google Apps Script for the "Blanket Resort Forms" sheet.
// Paste this into the sheet's Apps Script project (Extensions > Apps Script), replace SECRET below with a long
// random phrase of your own, then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
// Put the web app address (ends in /exec) in GOOGLE_SHEETS_WEBHOOK_URL and the same phrase in GOOGLE_SHEETS_SECRET.
// Never share the phrase in chat or commit it to GitHub.

const SECRET = "PUT-YOUR-OWN-LONG-RANDOM-PHRASE-HERE";
const CV_FOLDER_NAME = "Blanket careers CVs"; // created in your Google Drive the first time a CV arrives

const TABS = {
  enquiry: ["Received", "Resort", "Name", "Phone", "Email", "Check-in", "Check-out", "Guests", "Message", "Page"],
  career: ["Received", "Name", "Email", "Phone", "Department", "Resort", "Message", "CV link"],
};

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.secret !== SECRET) return out({ ok: false, error: "Not allowed" });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const received = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm");

    if (d.form === "enquiry") {
      const sh = tab(ss, "Enquiries", TABS.enquiry);
      sh.appendRow([received, d.stay, d.name, text(d.phone), d.email, d.checkin, d.checkout, d.guests, d.message, d.page]);
    } else if (d.form === "career") {
      const sh = tab(ss, "Careers", TABS.career);
      let link = "";
      if (d.cvBase64) {
        const folders = DriveApp.getFoldersByName(CV_FOLDER_NAME);
        const folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(CV_FOLDER_NAME);
        const blob = Utilities.newBlob(Utilities.base64Decode(d.cvBase64), d.cvType, received.replace(/[: ]/g, "-") + " " + d.cvName);
        link = folder.createFile(blob).getUrl();
      }
      sh.appendRow([received, d.name, d.email, text(d.phone), d.department, d.resort, d.message, link]);
    } else {
      return out({ ok: false, error: "Unknown form" });
    }
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

// Keeps phone numbers as text so "+91 ..." is not turned into a formula.
function text(v) {
  return v ? "'" + v : "";
}

function tab(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  }
  return sh;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
