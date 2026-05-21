import { chromium } from "playwright";
import { mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const framesDir = resolve("demo/frames");
const outputDir = resolve("demo/output");
const source = pathToFileURL(resolve("demo/animation.html")).toString();
const fps = 24;
const seconds = 8;
const totalFrames = fps * seconds;

await rm(framesDir, { recursive: true, force: true });
await mkdir(framesDir, { recursive: true });
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 720, height: 720 }, deviceScaleFactor: 1 });

for (let frame = 0; frame < totalFrames; frame += 1) {
  const progress = frame / (totalFrames - 1);
  await page.goto(`${source}?p=${progress.toFixed(6)}`);
  await page.screenshot({
    path: `${framesDir}/frame-${String(frame).padStart(3, "0")}.png`,
    fullPage: false
  });
}

await browser.close();
console.log(`Rendered ${totalFrames} PNG frames to ${framesDir}`);
