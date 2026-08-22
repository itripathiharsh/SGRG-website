import { chromium } from 'playwright';
const pages = [
  ['home', 'https://sgrg.in/'],
  ['rajendra-company', 'https://sgrg.in/rajendra-company-construction-materials-supplier-in-india/'],
  ['sgrg-infra-solutions', 'https://sgrg.in/sgrg-infra-solutions-pvt-ltd/'],
  ['sgrg-services', 'https://sgrg.in/sgrg-services-pvt-ltd/'],
  ['sgrg-technologies', 'https://sgrg.in/sgrg-technologies-pvt-ltd/'],
  ['sgrg-automobiles', 'https://sgrg.in/tata-authorized-service-station-largest-tata-service-station-in-up/'],
  ['careers', 'https://sgrg.in/careers/'],
  ['be-our-associates', 'https://sgrg.in/be-our-associates/'],
  ['contact-us', 'https://sgrg.in/contact-us/'],
  ['our-team', 'https://sgrg.in/our-team/'],
];
const viewports = [['desktop', 1440, 900], ['mobile', 390, 844]];
const browser = await chromium.launch();
for (const [vp, w, h] of viewports) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  for (const [name, url] of pages) {
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(2500);
      // scroll to bottom to trigger lazy load / animations
      await page.evaluate(async () => { await new Promise(r => { let y = 0; const t = setInterval(() => { y += 600; window.scrollTo(0, y); if (y >= document.body.scrollHeight) { clearInterval(t); r(); } }, 100); }); });
      await page.waitForTimeout(1500);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(800);
      await page.screenshot({ path: `D:/sgrg/reference/current-site/${name}-${vp}.png`, fullPage: true });
      console.log('OK', name, vp);
    } catch (e) { console.log('FAIL', name, vp, e.message.slice(0, 100)); }
  }
  await ctx.close();
}
await browser.close();
