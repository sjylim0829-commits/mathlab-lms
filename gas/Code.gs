/**
 * Legacy Apps Script endpoint retired in favor of Firebase Cloud Functions (`authG1`, `registerStudent`, `lmsApi`).
 * All unauthenticated roster reads and password mutations are permanently disabled (`A1-5`).
 */

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      success: false,
      error: 'endpoint_retired',
      message: 'This legacy Apps Script endpoint is retired. Use Firebase authenticated APIs.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost() {
  return ContentService
    .createTextOutput(JSON.stringify({
      success: false,
      error: 'endpoint_retired',
      message: 'This legacy Apps Script endpoint is retired. Use Firebase authenticated APIs.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}
