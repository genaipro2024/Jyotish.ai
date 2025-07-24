// services/pdfService.js
const puppeteer = require('puppeteer');
const fs = require('fs');

async function generatePDF(htmlContent) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(htmlContent);
  const pdfPath = `/tmp/report-${Date.now()}.pdf`;
  await page.pdf({ path: pdfPath, format: 'A4' });
  await browser.close();
  return pdfPath;
}

module.exports = { generatePDF };
