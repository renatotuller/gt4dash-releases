const NOTIFY_EMAIL = 'renatotuller@gmail.com';
const SPREADSHEET_ID = '1ydqK_VKtr5LPTSughbFIB9_gqd46EP-UI7M5Ex6di08';

var HEADERS = [
  'received_at',
  'ts',
  'appVersion',
  'versionCode',
  'profileId',
  'bleName',
  'evidence',
  'sample',
  'installId',
  'unmappedTypes',
  'language',
  'country'
];

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);
    var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
    ensureHeaders_(sheet);
    var unmapped = '';
    if (data.unmappedTypes && typeof data.unmappedTypes === 'object') {
      unmapped = JSON.stringify(data.unmappedTypes);
    }
    sheet.appendRow([
      new Date(),
      data.ts || '',
      data.appVersion || '',
      data.versionCode || '',
      data.profileId || '',
      data.bleName || '',
      data.evidence || '',
      (data.sample && typeof data.sample === 'object') ? JSON.stringify(data.sample) : (data.sample || ''),
      data.installId || '',
      unmapped,
      data.language || '',
      data.country || ''
    ]);
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: '[GT4 Dash] Compat ' + (data.evidence || '?') + ' / ' + (data.profileId || data.bleName || '?') +
          ' / ' + (data.country || data.language || '?'),
        body: raw
      });
    } catch (mailErr) {}
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'gt4dash-compat-report' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function ensureHeaders_(sheet) {
  var lastCol = Math.max(sheet.getLastColumn(), HEADERS.length);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    return;
  }
  var existing = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  var needs = false;
  for (var i = 0; i < HEADERS.length; i++) {
    if (String(existing[i] || '') !== HEADERS[i]) {
      needs = true;
      break;
    }
  }
  if (needs) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
}
