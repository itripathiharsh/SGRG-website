import { chromium } from 'playwright';
const pages = ['index','about','rajendra-company','sgrg-infra-solutions','sgrg-automobiles','sgrg-services','sgrg-technologies','products','services','projects','careers','be-our-associates','contact-us','our-team'];
const browser = await chromium.launch();
const results = [];
for (const [vp, w, h] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0,120)); });
  page.on('pageerror', e => errs.push(('PAGEERROR ' + e.message).slice(0,120)));
  for (const name of pages) {
    try {
      await page.goto(`http://localhost:8123/${name}.html`, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(600);
      // scroll through to trigger reveals
      await page.evaluate(async () => { await new Promise(r => { let y = 0; const t = setInterval(() => { y += 700; window.scrollTo(0, y); if (y >= document.body.scrollHeight) { clearInterval(t); r(); } }, 60); }); });
      await page.evaluate(() => window.scrollTo(0,0));
      await page.waitForTimeout(400);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 1) results.push(`${name}-${vp}: HORIZONTAL OVERFLOW ${overflow}px`);
      if (errs.length) results.push(`${name}-${vp}: CONSOLE ${JSON.stringify(errs.slice(0,3))}`);
      await page.screenshot({ path: `D:/sgrg/reference/new-site/${name}-${vp}.png`, fullPage: true });
    } catch (e) { results.push(`${name}-${vp}: FAIL ${e.message.slice(0,80)}`); }
  }
  await ctx.close();
}
await browser.close();
console.log(results.length ? results.join('\n') : 'ALL PAGES CLEAN — no overflow, no console errors');
