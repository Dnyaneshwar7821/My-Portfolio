import { test, expect } from "@playwright/test"
import { readFile } from "node:fs/promises"
import projects from "../src/data/Projects.js"
import { person } from "../src/data/profile.js"

test.beforeEach(async ({ page }) => {
  await page.route("https://api.github.com/**", route => route.fulfill({ status: 403 }))
})

test("navigation, project filters, case study and request flow", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "View projects" }).click()
  await expect(page.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("aria-current", "location")
  await page.getByRole("button", { name: "AI", exact: true }).click()
  await expect(page.locator(".project-card")).toHaveCount(2)
  await page.getByRole("link", { name: "Explore SpeakMate AI" }).last().click()
  await expect(page).toHaveURL(/projects\/speakmate$/)
  await page.getByRole("button", { name: "Next step" }).click()
  await expect(page.locator(".step")).toContainText("JWT")
  await page.getByRole("button", { name: /AI tutor/ }).click()
  await expect(page.locator(".step")).toContainText("Groq")
  await page.getByText("Simulate a model outage").click()
  await expect(page.locator(".step")).toContainText("rule-based")
  await page.getByText("Normal request").click()
  await expect(page.locator(".step")).toContainText("learner speaks")
  await page.getByRole("link", { name: "All projects" }).click()
  await expect(page.locator("#projects h2")).toBeInViewport()
})

test("public projects offer desktop, phone and external links", async ({ page }) => {
  for (const project of projects.filter(p => p.live)) {
    await page.goto("/projects/" + project.id)
    await expect(page.locator("h1")).toContainText(project.title)
    await expect(page.getByText("Live demo")).toHaveAttribute("href", project.live)
    await expect(page.getByText("GitHub", { exact: true })).toHaveAttribute("href", project.github)
    await expect(page.locator(".preview img")).toHaveJSProperty("naturalWidth", 1440)
    await page.getByRole("button", { name: "Mobile" }).click()
    await expect(page.locator(".preview img")).toHaveJSProperty("naturalWidth", 780)
    await page.getByRole("button", { name: "Desktop" }).click()
    await expect(page.locator(".preview img")).toHaveJSProperty("naturalWidth", 1440)
  }
})

test("mobile menu, persistent theme, skills and latest résumé", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto("/")
  await page.getByLabel("Switch to light theme").click()
  await page.reload()
  await expect(page.getByLabel("Switch to dark theme")).toBeVisible()
  await page.getByLabel("Open navigation").click()
  await page.getByRole("dialog").getByText("Skills").click()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(page.locator("#skills h2")).toBeInViewport()
  await page.getByRole("button", { name: "AI & speech" }).click()
  await expect(page.locator(".skill-detail")).toContainText("Groq")
  const downloadEvent = page.waitForEvent("download")
  await page.locator("header .resume").click()
  const download = await downloadEvent
  expect(download.suggestedFilename()).toBe(person.download)
  expect((await readFile(await download.path())).equals(await readFile("public/resume.pdf"))).toBe(true)
})

test("command palette and contact validation", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible()
  await page.keyboard.press("Control+k")
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await page.keyboard.press("Control+k")
  await page.getByLabel("Search commands").fill("contact")
  await page.keyboard.press("Enter")
  await expect(page.locator("#contact h2")).toBeInViewport()
  await page.locator("form button").click()
  await expect(page.locator("input[name=name]")).toBeFocused()
  await expect(page.locator(".email-row a")).toHaveAttribute("href", "mailto:" + person.email)
  await expect(page.locator(".repo")).toHaveCount(3)
})

test("no horizontal overflow across phone, tablet and desktop layouts", async ({ page }) => {
  for (const route of ["/", "/projects/speakmate", "/projects/attendify"]) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 375, 430, 768, 820, 950, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 820 })
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect.soft(overflow, route + " at " + width).toBe(0)
      if (route === "/") {
        const fits = await page.locator("h1").evaluate(el => el.scrollWidth <= el.clientWidth)
        expect.soft(fits, "Name at " + width).toBe(true)
      }
    }
  }
})
