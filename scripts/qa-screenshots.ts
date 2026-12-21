import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const widths = [1440, 1280, 1024, 768, 390, 360];
const pages = [
  ["home", "/"],
  ["explore", "/explore/"],
  ["series", "/series/"],
  ["series-detail", "/series/quran-stories/"],
  ["watch", "/watch/allahs-blessing-iron/"],
  ["shorts", "/shorts/"],
  ["library", "/library/"],
  ["article", "/library/iron-quran-and-creation/"],
  ["studio", "/studio/"],
  ["studio-article", "/studio/visual-interpretation/"],
  ["process", "/our-process/"],
  ["standards", "/editorial-standards/"],
  ["about", "/about/"],
] as const;

async function main() {
  const outDir = path.join(process.cwd(), "docs/qa/screenshots");
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    for (const [name, route] of pages) {
      await page.goto(`http://127.0.0.1:4173${route}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(400);
      await page.screenshot({
        path: path.join(outDir, `${name}-${width}.png`),
        fullPage: true,
      });
    }
    await page.close();
  }
  await browser.close();
}

main();
