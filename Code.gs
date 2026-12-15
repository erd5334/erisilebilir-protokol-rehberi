/**
 * Erişilebilir Protokol ve Sosyal Davranış Rehberi (12 Hafta) — Google Apps Script Web App
 * Recep Tayyip Erdoğan Üniversitesi • Sosyal Bilimler MYO
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('Erişilebilir Protokol ve Sosyal Davranış Rehberi (12 Hafta)')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
