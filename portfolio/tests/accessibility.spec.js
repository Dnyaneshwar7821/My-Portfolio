import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

for (const [theme, width] of [["dark", 1366], ["light", 375]]) {
  test("accessible page structure and contrast in " + theme + " mode", async ({ page }) => {
    test.setTimeout(160000)
    await page.route("https://api.github.com/**", route => route.fulfill({ status: 403 }))
    await page.setViewportSize({ width, height: 820 })
    await page.addInitScript(mode => localStorage.setItem("theme", mode), theme)
    for (const path of ["/", "/about", "/lab", "/resume", "/experience", "/skills", "/certifications", "/contact", "/projects", "/projects/speakmate", "/projects/hireorbit", "/projects/attendify", "/projects/sprintboard", "/projects/speakmate?view=developer"]) {
      await page.goto(path)
      await page.evaluate(() => document.fonts.ready)
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
      expect.soft(violations.map(v => ({
        id: v.id, nodes: v.nodes.map(n => n.target), message: v.nodes[0].failureSummary,
      })), path).toEqual([])
    }
  })
}
