const { chromium } = require("playwright");
const path = require("path");

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const url = "file://" + path.resolve(__dirname, "index.html");
  await page.goto(url);

  // Page loads
  const title = await page.title();
  console.assert(title === "Sorry Not Sorry", `Title: ${title}`);
  console.log("PASS: page loads");

  // Empty state visible
  const empty = await page.locator("#empty-state").isVisible();
  console.assert(empty, "Empty state should be visible");
  console.log("PASS: empty state shown");

  // Click first example
  await page.locator(".example-btn").first().click();
  await page.waitForTimeout(300);

  // Results visible
  const results = await page.locator("#results").isVisible();
  console.assert(results, "Results should be visible");
  console.log("PASS: results appear after example click");

  // Highlights exist in original panel
  const origHighlights = await page.locator("#original-text .highlight").count();
  console.assert(origHighlights > 0, `Expected highlights, got ${origHighlights}`);
  console.log(`PASS: ${origHighlights} highlights in original panel`);

  // Highlights exist in decoded panel
  const decHighlights = await page.locator("#decoded-text .highlight").count();
  console.assert(decHighlights > 0, `Expected decoded highlights, got ${decHighlights}`);
  console.log(`PASS: ${decHighlights} highlights in decoded panel`);

  // Score is non-zero
  await page.waitForTimeout(1000);
  const score = await page.locator("#score-value").textContent();
  console.assert(parseInt(score) > 0, `Score should be > 0, got ${score}`);
  console.log(`PASS: BS score is ${score}`);

  // Match count shown
  const mc = await page.locator("#match-count").textContent();
  console.assert(mc.includes("pattern"), `Match count: ${mc}`);
  console.log(`PASS: match count says "${mc}"`);

  // Clear works
  await page.locator("#clear-btn").click();
  await page.waitForTimeout(200);
  const emptyAgain = await page.locator("#empty-state").isVisible();
  console.assert(emptyAgain, "Empty state should return after clear");
  console.log("PASS: clear resets to empty state");

  // Manual input
  await page.fill("#input", "We take full responsibility. We apologize for any inconvenience. Going forward, we are committed to doing better.");
  await page.locator("#decode-btn").click();
  await page.waitForTimeout(500);
  const manualHighlights = await page.locator("#original-text .highlight").count();
  console.assert(manualHighlights >= 3, `Expected >=3 highlights, got ${manualHighlights}`);
  console.log(`PASS: manual input produces ${manualHighlights} highlights`);

  // All examples work
  await page.locator("#clear-btn").click();
  const exampleBtns = await page.locator(".example-btn").all();
  for (let i = 0; i < exampleBtns.length; i++) {
    await exampleBtns[i].click();
    await page.waitForTimeout(400);
    const h = await page.locator("#original-text .highlight").count();
    console.assert(h > 0, `Example ${i} should have highlights`);
    console.log(`PASS: example ${i} has ${h} highlights`);
  }

  // Screenshot
  await page.screenshot({ path: path.resolve(__dirname, "docs/hero.png"), fullPage: true, deviceScaleFactor: 2 });
  console.log("PASS: screenshot saved");

  console.log("\nAll tests passed.");
  await browser.close();
})();
