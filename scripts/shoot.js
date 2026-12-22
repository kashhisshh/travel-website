const puppeteer = require("puppeteer-core");
const fs = require("fs");

const OUT = "/downloads/shots";
fs.mkdirSync(OUT, { recursive: true });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function shoot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("shot", name);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/usr/bin/google-chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-dev-shm-usage", "--force-device-scale-factor=1", "--hide-scrollbars"],
  });

  const page = await browser.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));

  // ---------- desktop ----------
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await wait(1200);
  await shoot(page, "d-01-hero");

  const layout = await page.evaluate(() => {
    const ride = document.querySelector('[aria-label="The ride, in one scroll"]');
    const stops = document.querySelector("#stops");
    return {
      rideTop: ride ? ride.getBoundingClientRect().top + window.scrollY : 0,
      rideHeight: ride ? ride.offsetHeight : 0,
      stopsTop: stops ? stops.getBoundingClientRect().top + window.scrollY : 0,
      docHeight: document.body.scrollHeight,
    };
  });
  console.log(JSON.stringify(layout));

  for (const [name, p] of [
    ["d-02-ride-12", 0.12],
    ["d-03-ride-34", 0.34],
    ["d-04-ride-5", 0.5],
    ["d-05-ride-76", 0.76],
  ]) {
    await page.evaluate((y) => window.scrollTo(0, y), layout.rideTop + (layout.rideHeight - 847) * p);
    await wait(900);
    await shoot(page, name);
  }
  const hintOpacity = await page.evaluate(() => {
    const els = Array.from(document.querySelectorAll("*")).filter((e) => e.textContent === "SCROLL TO RIDE");
    return els.map((e) => getComputedStyle(e.parentElement).opacity);
  });
  console.log("HINT OPACITY AT 76%:", JSON.stringify(hintOpacity));

  await page.evaluate((y) => window.scrollTo(0, y - 40), layout.stopsTop);
  await wait(400);
  await wait(900);
  await shoot(page, "d-06-stops");
  await page.evaluate((y) => window.scrollTo(0, y + 760), layout.stopsTop);
  await wait(900);
  await shoot(page, "d-07-stops-2");
  const mapTop = await page.evaluate(() => {
    const m = document.querySelector("#map");
    return m ? m.getBoundingClientRect().top + window.scrollY : 0;
  });
  await page.evaluate((y) => window.scrollTo(0, y - 20), mapTop);
  await wait(2500);
  await shoot(page, "d-07b-map");

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight - 1500));
  await wait(900);
  await shoot(page, "d-08-cta");

  const creditsTop = await page.evaluate(() => {
    const c = document.querySelector("#credits");
    return c ? c.getBoundingClientRect().top + window.scrollY : 0;
  });
  await page.evaluate((y) => window.scrollTo(0, y - 20), creditsTop);
  await wait(700);
  await shoot(page, "d-08b-credits");

  // planner 8 days
  await page.goto("http://localhost:3000/planner?days=8", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await wait(1000);
  await shoot(page, "d-09-planner-top");
  await page.evaluate(() => window.scrollTo(0, 620));
  await wait(2200);
  await shoot(page, "d-09b-planner-map");
  await page.evaluate(() => window.scrollTo(0, 1200));
  await wait(700);
  await shoot(page, "d-10-planner-days");
  await page.evaluate(() => window.scrollTo(0, 1700));
  await wait(700);
  await shoot(page, "d-11-planner-days2");

  // planner 6 days
  await page.goto("http://localhost:3000/planner?days=6", { waitUntil: "domcontentloaded", timeout: 60000 });
  await wait(900);
  await shoot(page, "d-12-planner6");

  // ---------- mobile ----------
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await wait(1200);
  await shoot(page, "m-01-hero");

  const mLayout = await page.evaluate(() => {
    const ride = document.querySelector('[aria-label="The ride, in one scroll"]');
    const stops = document.querySelector("#stops");
    return {
      rideTop: ride ? ride.getBoundingClientRect().top + window.scrollY : 0,
      rideHeight: ride ? ride.offsetHeight : 0,
      stopsTop: stops ? stops.getBoundingClientRect().top + window.scrollY : 0,
    };
  });

  for (const [name, p] of [
    ["m-02-ride-2", 0.2],
    ["m-03-ride-34", 0.34],
    ["m-04-ride-76", 0.76],
  ]) {
    await page.evaluate((y) => window.scrollTo(0, y), mLayout.rideTop + (mLayout.rideHeight - 788) * p);
    await wait(900);
    await shoot(page, name);
  }
  await page.evaluate((y) => window.scrollTo(0, y - 20), mLayout.stopsTop);
  await wait(900);
  await shoot(page, "m-05-stops");

  await page.goto("http://localhost:3000/planner?days=8", { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.addStyleTag({ content: "html{scroll-behavior:auto !important}" });
  await wait(900);
  await shoot(page, "m-06-planner-top");
  await page.evaluate(() => window.scrollTo(0, 780));
  await wait(700);
  await shoot(page, "m-07-planner-days");

  console.log("ERRORS:", JSON.stringify(errors.slice(0, 12)));
  await browser.close();
})().catch((e) => {
  console.error("FAIL", e);
  process.exit(1);
});
