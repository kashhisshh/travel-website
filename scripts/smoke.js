const puppeteer = require("puppeteer-core");

const BASE = process.argv[2];
if (!BASE) {
  console.error("usage: node scripts/smoke.js https://example.vercel.app");
  process.exit(1);
}
const OUT = "/downloads/shots";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--hide-scrollbars"],
  });
  const page = await browser.newPage();
  const errors = [];
  const failed = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("requestfailed", (r) => failed.push(`${r.failure()?.errorText} ${r.url().slice(0, 90)}`));

  // phone
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto(BASE + "/", { waitUntil: "networkidle2", timeout: 60000 });
  await wait(1500);
  await page.screenshot({ path: `${OUT}/live-m-hero.png` });

  const home = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector("h1")?.textContent?.trim(),
    tiles: document.querySelectorAll(".leaflet-tile-loaded").length,
    maps: document.querySelectorAll(".leaflet-container").length,
    svgs: document.querySelectorAll("svg").length,
  }));
  console.log("HOME", JSON.stringify(home));

  // planner
  await page.goto(BASE + "/planner?days=6", { waitUntil: "networkidle2", timeout: 60000 });
  await wait(1800);
  const plan = await page.evaluate(() => ({
    days: document.querySelectorAll("article").length,
    hasDays: document.body.innerText.includes("DAY 01"),
    hasSix: document.body.innerText.includes("The straight run"),
    tiles: document.querySelectorAll(".leaflet-tile-loaded").length,
  }));
  console.log("PLANNER6", JSON.stringify(plan));
  await page.screenshot({ path: `${OUT}/live-m-planner.png` });

  // desktop map
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(BASE + "/#map", { waitUntil: "networkidle2", timeout: 60000 });
  await wait(2500);
  const map = await page.evaluate(() => ({
    tiles: document.querySelectorAll(".leaflet-tile-loaded").length,
    pins: document.querySelectorAll("path.leaflet-interactive").length,
  }));
  console.log("MAP", JSON.stringify(map));
  await page.screenshot({ path: `${OUT}/live-d-map.png` });

  console.log("ERRORS", JSON.stringify(errors.slice(0, 6)));
  console.log("FAILED", JSON.stringify(failed.slice(0, 6)));
  await browser.close();
})().catch((e) => {
  console.error("SMOKE FAIL", e);
  process.exit(1);
});
