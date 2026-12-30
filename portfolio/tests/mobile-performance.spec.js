import { expect, test } from "@playwright/test"

test.use({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75 })

test("mobile first load fetches one responsive hero and defers 3D", async ({page}) => {
  await page.goto("/", { waitUntil: "networkidle" })
  await page.evaluate(() => document.fonts.ready)
  const hero = page.locator(".artifact")
  await expect(hero).toBeVisible()
  await expect(hero).toHaveAttribute("fetchpriority", "high")
  await expect(page.locator(".model-stage canvas")).toHaveCount(0)

  // Guard the cold transfer budget without tying CI to a particular CPU speed.
  const assets = await hero.evaluate(image => {
    const requests = performance.getEntriesByType("resource")
    const matches = requests.filter(entry => entry.name === image.currentSrc)
    const bytes = entries => entries.reduce((n, entry) => n + entry.encodedBodySize, 0)
    return {
      downloads: matches.length,
      hero: bytes(matches),
      total: bytes(requests),
      scripts: bytes(requests.filter(entry => entry.initiatorType === "script")),
    }
  })
  expect(assets.downloads).toBe(1)
  expect(assets.hero).toBeGreaterThan(0)
  expect(assets.hero).toBeLessThan(45 * 1024)
  expect(assets.scripts).toBeLessThan(160 * 1024)
  expect(assets.total).toBeLessThan(320 * 1024)
})

test("keyboard access and the scroll indicator survive initialisation", async ({ page }) => {
  await page.goto("/")
  const progress = () => page.locator(".progress").evaluate(bar =>
    bar.getBoundingClientRect().width / window.innerWidth
  )
  await expect.poll(progress).toBeLessThan(0.1)
  await page.keyboard.press("Tab")
  await expect(page.getByText("Skip to content")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("main")).toBeFocused()
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await expect.poll(progress).toBeGreaterThan(0.9)
})
