function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetTamu = ss.getSheetByName('Daftar_Tamu');
  const sheetKonfirmasi = ss.getSheetByName('Konfirmasi');

  let tamuData = [];
  if (sheetTamu.getLastRow() > 1) {
    tamuData = sheetTamu.getRange('A2:A' + sheetTamu.getLastRow())
      .getValues().flat().filter(String);
  }

  let hadirData = [];
  if (sheetKonfirmasi.getLastRow() > 1) {
    const rows = sheetKonfirmasi.getRange('A2:D' + sheetKonfirmasi.getLastRow()).getValues();
    hadirData = rows.reverse().map(r => ({
      instansi: r[1],
      perwakilan: r[2],
      status: r[3]
    }));
  }

  return ContentService.createTextOutput(JSON.stringify({
    tamu: tamuData,
    hadir: hadirData
  })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheetKonfirmasi = ss.getSheetByName('Konfirmasi');
  const data = JSON.parse(e.postData.contents);

  sheetKonfirmasi.appendRow([
    new Date(),
    data.instansi,
    data.perwakilan || '-',
    data.status
  ]);

  return ContentService.createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
