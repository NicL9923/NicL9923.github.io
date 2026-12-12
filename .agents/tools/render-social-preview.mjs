import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const output =
  process.argv[2] ??
  fileURLToPath(new URL('../../public/social-preview.jpg', import.meta.url));
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    offline: true,
  });
  await page.goto(new URL('social-preview.html', import.meta.url).href);
  const loaded = await page.evaluate(async () => {
    const faces = await document.fonts.load('700 58px "Plus Jakarta Sans"');
    return faces.length > 0;
  });
  if (!loaded) throw new Error('The social preview font did not load');
  await page.screenshot({ path: output, type: 'jpeg', quality: 88 });
  console.log(`Wrote ${output}`);
} finally {
  await browser.close();
}
