// Makes the resume PDF and the link-preview image from the site itself.
// "npm run assets" builds the site, then runs this with Microsoft Edge.
import { chromium } from 'playwright-core';
import { preview } from 'astro';

const server = await preview({ root: process.cwd(), server: { port: 4399 }, logLevel: 'error' });
const base = `http://localhost:${server.port}`;
const browser = await chromium.launch({ channel: 'msedge' });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light' });
  await page.goto(`${base}/resume/`, { waitUntil: 'networkidle' });
  await page.pdf({ path: 'public/Afzalur-Rahman-Resume.pdf', preferCSSPageSize: true, printBackground: true });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.screenshot({ path: 'public/preview.png' });
  console.log('Wrote public/Afzalur-Rahman-Resume.pdf and public/preview.png');
} finally {
  await browser.close();
  await server.stop();
}
