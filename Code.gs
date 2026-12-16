/**
 * RTEÜ Erişilebilir Ders Rehberleri Portalı (3 Ders) — Google Apps Script Web App
 * Protokol ve Sosyal Davranış • Sektör Uygulamaları • Etkili ve Güzel Konuşma
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('RTEÜ Erişilebilir Ders Rehberleri Portalı (3 Ders)')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
