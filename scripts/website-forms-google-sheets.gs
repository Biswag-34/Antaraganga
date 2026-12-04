const WEBSITE_FORM_TABS = {
  contact: {
    name: 'Contact Enquiries',
    columns: {
      type: 'Enquiry type',
      organisation: 'Organisation',
      name: 'Name',
      email: 'Email',
      interest: 'Area of interest',
      message: 'Message',
    },
  },
  donation: {
    name: 'Donation Requests',
    columns: {
      programme: 'Programme ID',
      programmeName: 'Programme',
      name: 'Name',
      phone: 'Phone',
    },
  },
  career: {
    name: 'Career Applications',
    columns: {
      name: 'Name',
      email: 'Email',
      phone: 'Phone',
      role: 'Position',
      cvName: 'CV file name',
      cvLink: 'CV link',
    },
  },
};
const WEBSITE_CV_MAX_BYTES = 4 * 1024 * 1024;
const WEBSITE_REQUEST_MAX_BYTES = 6 * 1024 * 1024;
const WEBSITE_FIELD_LIMITS = {
  type: 40,
  organisation: 180,
  name: 120,
  email: 254,
  interest: 250,
  message: 4000,
  programme: 1000,
  programmeName: 1000,
  phone: 32,
  role: 1000,
  cvName: 32 * 1024,
};

function setupWebsiteForms() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (!spreadsheet) throw new Error('Open Apps Script from your Google Sheet, then run setup.');

  for (const form of Object.values(WEBSITE_FORM_TABS)) {
    const sheet = spreadsheet.getSheetByName(form.name) || spreadsheet.insertSheet(form.name);
    const headers = websiteColumns(form);
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    } else if (!websiteHasHeaders(sheet, headers)) {
      throw new Error(`Rename your existing ${form.name} tab and run setup again.`);
    }
    sheet.setFrozenRows(1);
  }

  const properties = PropertiesService.getScriptProperties();
  const token =
    properties.getProperty('WEBSITE_FORMS_TOKEN') || Utilities.getUuid().replace(/-/g, '');
  const folderId = properties.getProperty('WEBSITE_FORMS_CV_FOLDER_ID');
  const folder = folderId
    ? DriveApp.getFolderById(folderId)
    : DriveApp.createFolder('Website Career CVs');
  SpreadsheetApp.flush();
  properties.setProperties({
    WEBSITE_FORMS_TOKEN: token,
    WEBSITE_FORMS_CV_FOLDER_ID: folder.getId(),
    WEBSITE_FORMS_SPREADSHEET_ID: spreadsheet.getId(),
  });
  console.log(
    'Setup complete. Copy WEBSITE_FORMS_TOKEN from Project Settings > Script properties.'
  );
}

function doPost(event) {
  const content = event?.postData?.contents;
  if (
    typeof content !== 'string' ||
    content.length > WEBSITE_REQUEST_MAX_BYTES ||
    event.contentLength > WEBSITE_REQUEST_MAX_BYTES
  ) {
    return websiteReply({ ok: false });
  }

  const properties = PropertiesService.getScriptProperties();
  const token = properties.getProperty('WEBSITE_FORMS_TOKEN');
  const spreadsheetId = properties.getProperty('WEBSITE_FORMS_SPREADSHEET_ID');
  let submission;
  try {
    submission = JSON.parse(content);
  } catch {
    return websiteReply({ ok: false });
  }
  if (
    !spreadsheetId ||
    !websiteTokenMatches(token, submission?.token) ||
    typeof submission.form !== 'string' ||
    !Object.prototype.hasOwnProperty.call(WEBSITE_FORM_TABS, submission.form) ||
    typeof submission.id !== 'string' ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(submission.id)
  ) {
    return websiteReply({ ok: false });
  }

  const form = WEBSITE_FORM_TABS[submission.form];
  const fields = Object.keys(form.columns);
  const row = [submission.id, new Date().toISOString()];
  for (const field of fields) {
    if (field === 'cvLink') {
      row.push('');
      continue;
    }
    const value = submission[field];
    const optional = field === 'organisation' && submission.type === 'Hospital enquiry';
    if (
      typeof value !== 'string' ||
      value.length > WEBSITE_FIELD_LIMITS[field] ||
      (!optional && !value.trim())
    ) {
      return websiteReply({ ok: false });
    }
    row.push(value);
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return websiteReply({ ok: false });
  try {
    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(form.name);
    if (!sheet || !websiteHasHeaders(sheet, websiteColumns(form)))
      return websiteReply({ ok: false });

    const lastRow = sheet.getLastRow();
    const existing =
      lastRow > 1 &&
      sheet
        .getRange(2, 1, lastRow - 1, 1)
        .createTextFinder(submission.id)
        .matchEntireCell(true)
        .findNext();
    if (!existing) {
      const cvIndex = fields.indexOf('cvLink') + 2;
      if (submission.form === 'career') {
        row[cvIndex] = saveWebsiteCv(
          submission,
          properties.getProperty('WEBSITE_FORMS_CV_FOLDER_ID')
        );
      }
      const cells = row.map((value, index) => {
        // Store submitted values as text, preserving signs, quotes and line breaks.
        const text = SpreadsheetApp.newRichTextValue().setText(value);
        if (submission.form === 'career' && index === cvIndex) text.setLinkUrl(value);
        return text.build();
      });
      if (lastRow >= sheet.getMaxRows()) sheet.insertRowsAfter(lastRow, 1);
      sheet.getRange(lastRow + 1, 1, 1, cells.length).setRichTextValues([cells]);
      SpreadsheetApp.flush();
    }
    return websiteReply({ ok: true, id: submission.id, form: submission.form });
  } catch {
    console.error(`Could not save a website ${submission.form} submission.`);
    return websiteReply({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function websiteTokenMatches(expected, supplied) {
  if (!expected || typeof supplied !== 'string' || expected.length !== supplied.length)
    return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index++) {
    difference |= expected.charCodeAt(index) ^ supplied.charCodeAt(index);
  }
  return difference === 0;
}

function websiteColumns(form) {
  return ['Submission ID', 'Submitted at (UTC)', ...Object.values(form.columns)];
}

function websiteHasHeaders(sheet, headers) {
  const actual = sheet.getRange(1, 1, 1, headers.length).getValues()[0];
  return headers.every((title, index) => title === actual[index]);
}

function saveWebsiteCv(submission, folderId) {
  if (
    !folderId ||
    typeof submission.cvBase64 !== 'string' ||
    submission.cvBase64.length > Math.ceil(WEBSITE_CV_MAX_BYTES / 3) * 4 ||
    submission.cvBase64.length % 4 !== 0 ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(submission.cvBase64) ||
    !/\.pdf$/i.test(submission.cvName)
  ) {
    throw new Error('Invalid CV upload.');
  }
  const bytes = Utilities.base64Decode(submission.cvBase64);
  if (
    bytes.length > WEBSITE_CV_MAX_BYTES ||
    !/^%PDF-\d\.\d$/.test(String.fromCharCode(...bytes.slice(0, 8)))
  ) {
    throw new Error('Invalid PDF.');
  }
  const digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, bytes);
  const fileName = `${submission.id}-${Utilities.base64EncodeWebSafe(digest).replace(/=+$/, '')}.pdf`;
  const folder = DriveApp.getFolderById(folderId);
  const existing = folder.getFilesByName(fileName);
  const file = existing.hasNext()
    ? existing.next()
    : folder.createFile(Utilities.newBlob(bytes, 'application/pdf', fileName));
  return file.getUrl();
}

function websiteReply(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(
    ContentService.MimeType.JSON
  );
}
