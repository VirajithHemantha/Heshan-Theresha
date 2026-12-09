/**
 * Wedding invitation — RSVP & Wishes → Google Sheet
 *
 * Sheet: https://docs.google.com/spreadsheets/d/1y0QY5y2V7RDs7bCrtzwH9v4mPbilKNIPiaCXLWfcgUg/edit
 * Tabs "RSVP" and "WISH" are created automatically (with headers) on first use.
 *
 * POST  (form data)  sheet=RSVP  fullName, guests, event
 * POST  (form data)  sheet=WISH  name, message, event
 * GET   ?action=wishes           → { ok: true, wishes: [{ name, message, time }] } newest first
 */

const SPREADSHEET_ID = '1y0QY5y2V7RDs7bCrtzwH9v4mPbilKNIPiaCXLWfcgUg';

const RSVP_HEADERS = ['Timestamp', 'Full Name', 'Guests', 'Event'];
const WISH_HEADERS = ['Timestamp', 'Name', 'Message', 'Event'];
const MAX_WISHES_RETURNED = 100;

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000); // avoid two guests writing the same row at once

  try {
    const p = parsePayload_(e);
    const sheetKey = String(p.sheet || '').toUpperCase();
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    if (sheetKey === 'RSVP') {
      const fullName = clean_(p.fullName, 120);
      if (!fullName) return json_({ ok: false, error: 'Name is required.' });

      const sheet = getSheet_(ss, 'RSVP', RSVP_HEADERS);
      sheet.appendRow([new Date(), fullName, clean_(p.guests, 5), clean_(p.event, 40)]);
      return json_({ ok: true });
    }

    if (sheetKey === 'WISH') {
      const name = clean_(p.name, 120);
      const message = clean_(p.message, 1000);
      if (!name || !message) return json_({ ok: false, error: 'Name and message are required.' });

      const sheet = getSheet_(ss, 'WISH', WISH_HEADERS);
      sheet.appendRow([new Date(), name, message, clean_(p.event, 40)]);
      return json_({ ok: true });
    }

    return json_({ ok: false, error: 'Invalid sheet. Use RSVP or WISH.' });
  } catch (err) {
    return json_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const action = String((e && e.parameter && e.parameter.action) || '').toLowerCase();

  if (action === 'wishes') {
    try {
      const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName('WISH');
      if (!sheet || sheet.getLastRow() < 2) return json_({ ok: true, wishes: [] });

      const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 3).getValues();
      const wishes = rows
        .filter((r) => r[1] && r[2])
        .map((r) => ({
          time: r[0] instanceof Date ? r[0].toISOString() : String(r[0]),
          name: String(r[1]),
          message: String(r[2]),
        }))
        .reverse()
        .slice(0, MAX_WISHES_RETURNED);

      return json_({ ok: true, wishes: wishes });
    } catch (err) {
      return json_({ ok: false, error: String((err && err.message) || err) });
    }
  }

  return json_({ ok: true, message: 'Wedding form endpoint is running.' });
}

/* ------------------------------------------------------------ helpers */

function parsePayload_(e) {
  const params = (e && e.parameter) || {};
  if (Object.keys(params).length > 0) return params;

  const body = (e && e.postData && e.postData.contents) || '';
  if (!body) return {};
  try {
    return JSON.parse(body);
  } catch (_) {
    return {};
  }
}

function getSheet_(ss, name, headers) {
  const sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Trims, caps length, and stops values starting with = + - @ being run as spreadsheet formulas. */
function clean_(value, maxLen) {
  let s = String(value == null ? '' : value).trim().slice(0, maxLen);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
