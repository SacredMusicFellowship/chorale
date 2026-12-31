// Opens every page of the built Storybook at desktop and phone width, and fails on accessibility
// problems (WCAG A and AA) or a page that doesn't load. Run `npm run build-storybook` first.
// Samples that show a problem on purpose go inside an element with data-a11y-sample.
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const site = fileURLToPath(new URL("../storybook-static", import.meta.url));
if (!existsSync(`${site}/index.json`)) {
  console.error("No built Storybook found. Run `npm run build-storybook` first.");
  process.exit(1);
}
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };

const server = createServer((request, response) => {
  const file = join(site, normalize(decodeURIComponent(new URL(request.url, "http://localhost").pathname)));
  try {
    const body = readFileSync(file);
    response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const entries = Object.values(JSON.parse(readFileSync(`${site}/index.json`, "utf8")).entries);
const browser = await chromium.launch();
const failures = [];

async function check(entry, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const where = `${entry.title} (${entry.name}) at ${width}px`;
  try {
    await page.goto(`${origin}/iframe.html?id=${entry.id}&viewMode=${entry.type === "docs" ? "docs" : "story"}`);
    await page.waitForFunction(() => /sb-show-(main|errordisplay|nopreview)/.test(document.body.className) && document.querySelector("#storybook-root > *, #storybook-docs > *"), null, { timeout: 20_000 });
    await page.waitForLoadState("networkidle");
    if (await page.locator("body.sb-show-errordisplay").count()) throw new Error("the page shows an error");
    await page.addScriptTag({ path: axe });
    const violations = await page.evaluate(async () => {
      const result = await window.axe.run(
        { include: [["#storybook-root"], ["#storybook-docs"]], exclude: [["[data-a11y-sample]"]] },
        { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
      );
      return result.violations.map(({ id, help, nodes }) => `${id}: ${help} (${nodes.length}, first: ${nodes[0].target.join(" ")})`);
    });
    for (const violation of violations) failures.push(`${where}: ${violation}`);
  } catch (error) {
    failures.push(`${where}: ${error.message.split("\n")[0]}`);
  } finally {
    await page.close();
  }
}

const jobs = entries.flatMap((entry) => [1280, 375].map((width) => () => check(entry, width)));
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close();
server.close();

if (failures.length) {
  console.error(`Accessibility problems:\n${failures.map((f) => `  - ${f}`).join("\n")}`);
  process.exit(1);
}
console.log(`Accessibility OK (${entries.length} pages at 2 widths).`);
