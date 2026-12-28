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
  await expect(page.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("aria-current", "page")
  await page.getByRole("button", { name: "Next project" }).click()
  await expect(page.locator(".spotlight h2")).toHaveText("HireOrbit")
  await page.keyboard.press("ArrowLeft")
  await expect(page.locator(".spotlight h2")).toHaveText("SpeakMate AI")
  await page.getByRole("button", { name: "AI", exact: true }).click()
  await expect(page.locator(".project-card")).toHaveCount(2)
  await page.getByRole("link", { name: /SpeakMate AI/ }).last().click()
  await expect(page).toHaveURL(/projects\/speakmate$/)
  await page.getByRole("button", { name: "Developer" }).click()
  await page.getByRole("button", { name: "Next step" }).click()
  await expect(page.locator(".step")).toContainText("JWT")
  await page.getByRole("button", { name: /AI tutor/ }).click()
  await expect(page.locator(".step")).toContainText("Groq")
  await page.getByText("Simulate a model outage").click()
  await expect(page.locator(".step")).toContainText("rule-based")
  await page.getByText("Normal request").click()
  await expect(page.locator(".step")).toContainText("learner speaks")
  await page.getByRole("link", { name: "All projects" }).click()
  await expect(page.locator(".spotlight h2")).toBeInViewport()
})

test("public projects offer desktop, phone and external links", async ({ page }) => {
  for (const project of projects.filter(p => p.live)) {
    await page.goto("/projects/" + project.id)
    await expect(page.locator("h1")).toContainText(project.title)
    await expect(page.getByText("Live demo")).toHaveAttribute("href", project.live)
    if (project.github) await expect(page.getByText("GitHub", { exact: true })).toHaveAttribute("href", project.github)
    await page.locator(".preview").scrollIntoViewIfNeeded()
    await expect(page.locator(".preview img")).toHaveJSProperty("naturalWidth", 1440)
    await page.getByRole("button", { name: "Tablet" }).click()
    await expect(page.locator(".preview img")).toHaveJSProperty("naturalWidth", 820)
    await page.getByRole("button", { name: "Mobile" }).click()
    await expect(page.locator(".preview img")).toHaveJSProperty("naturalWidth", 780)
    await page.getByRole("button", { name: "Desktop" }).click()
    await expect(page.locator(".preview img")).toHaveJSProperty("naturalWidth", 1440)
  }
})

test("mobile menu, persistent theme, skills and latest résumé", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto("/")
  await page.getByLabel("Switch to dark theme").click()
  await page.reload()
  await expect(page.getByLabel("Switch to light theme")).toBeVisible()
  await page.getByLabel("Open navigation").click()
  await page.getByRole("dialog").getByText("Skills").click()
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect(page.locator(".page-heading h1")).toBeInViewport()
  await page.getByRole("button", { name: "AI & speech", exact:true }).click()
  await expect(page.locator(".skill-detail")).toContainText("Groq")
  await expect(page.locator(".repo")).toHaveCount(3)
  const downloadEvent = page.waitForEvent("download")
  await page.locator("header .resume").click()
  await page.getByRole("link",{name:"Download PDF"}).click()
  const download = await downloadEvent
  expect(download.suggestedFilename()).toBe(person.download)
  expect((await readFile(await download.path())).equals(await readFile("public/resume.pdf"))).toBe(true)
})

test("command palette and contact validation", async ({ page }) => {
  await page.goto("/")
  await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible()
  await page.locator(".availability").focus()
  await page.keyboard.press("Control+k")
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await page.keyboard.press("Control+k")
  await page.getByLabel("Search commands").fill("contact")
  await page.keyboard.press("Enter")
  await expect(page.locator(".page-heading h1")).toBeInViewport()
  await page.locator("form button").click()
  await expect(page.locator("input[name=name]")).toBeFocused()
  await expect(page.locator(".email-row a")).toHaveAttribute("href", "mailto:" + person.email)

})

test("no horizontal overflow across phone, tablet and desktop layouts", async ({ page }) => {
  test.setTimeout(120000)
  for (const route of ["/", "/projects", "/about", "/lab", "/resume", "/experience", "/skills", "/certifications", "/contact", ...projects.map(p => "/projects/" + p.id), "/projects/speakmate?view=developer"]) {
    await page.goto(route)
    await page.evaluate(() => document.fonts.ready)
    for (const width of [320, 375, 430, 768, 820, 950, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 820 })
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect.soft(overflow, route + " at " + width).toBe(0)
      const clipped = await page.locator("main").evaluate(el => [...el.querySelectorAll("h1,h2,h3,button,a,input,select,img")].filter(item => {
        const { left, right } = item.getBoundingClientRect()
        return left < -1 || right > innerWidth + 1
      }).map(item => item.tagName + " " + item.textContent.slice(0, 20)))
      expect.soft(clipped, route + " clipped at " + width).toEqual([])
      if (route === "/") {
        const fits = await page.locator("h1").evaluate(el => el.scrollWidth <= el.clientWidth)
        expect.soft(fits, "Name at " + width).toBe(true)
      }
    }
  }
})

test("model layers, legacy anchors and career pages", async ({page})=>{
  await page.goto("/")
  await page.getByRole("button",{name:"Explore in 3D"}).click()
  await expect(page.locator(".rotor")).toHaveText(/Drag to rotate|Select a layer/,{timeout:25000})
  await page.getByRole("button",{name:"Backend",exact:true}).click()
  await page.locator(".model-caption a").click()
  await expect(page.locator(".skill-detail h2")).toHaveText("Backend & security")
  await page.goto("/#about")
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.locator(".portrait img")).toHaveJSProperty("naturalWidth", 984)
  await page.locator(".next-page").click()
  await page.getByRole("button", { name: "Testing across channels" }).click()
  await expect(page.locator(".trace")).toContainText("Regression tests")
  await page.getByRole("button", {name:"More",exact:true}).click()
  await page.getByRole("link", { name: "Certifications" }).click()
  await page.getByRole("button", { name: /Java \(Basic\)/ }).click()
  await expect(page.locator(".credential h2")).toHaveText("Java (Basic)")
  await page.getByRole("link", { name: "Java skills" }).click()
  await expect(page.locator(".skill-detail")).toContainText("Java 8 & 17")
})

test("guided replies, interview stages, roll call and Kanban examples", async ({ page }) => {
  await page.goto("/projects/speakmate")
  await page.getByText("I liking coffee.").click()
  await expect(page.getByRole("status")).toContainText("Try again")
  for (const answer of ["I’d like a coffee, please.", "Yes, a little, please.", "To go, please."]) {
    await page.getByText(answer, { exact: true }).click()
    await page.getByRole("button", { name: "Continue" }).click()
  }
  await expect(page.getByRole("status")).toContainText("Lesson complete")
  await page.locator(".next-page").click()
  await page.getByLabel("Java developer stage").selectOption({ label: "Offer" })
  await expect(page.locator(".stats")).toContainText("1 Offer")
  await page.getByText("Reset").click()
  await expect(page.locator(".stats")).toContainText("0 Offer")
  await page.locator(".next-page").click()
  await page.getByLabel("Yash present").check()
  await expect(page.locator(".meter")).toContainText("80%")
  await page.getByText("View report").click()
  await expect(page.locator(".report")).toContainText("Aarav, Neha, Yash")
  await page.locator(".next-page").click()
  await page.getByLabel("New task").fill("Review portfolio")
  await page.getByLabel("New task").press("Enter")
  await page.getByLabel("Move Review portfolio").selectOption({ label: "Done" })
  await expect(page.getByRole("status")).toContainText("2 / 4 complete")
  await page.getByRole("link", { name: "Explore the architecture" }).click()
  await expect(page.locator(".architecture")).toBeVisible()
  await page.locator(".next-page").click()
  await expect(page).toHaveURL(/speakmate\?view=developer/)
})

test("motion runs on each page and the visitor can turn it off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" })
  for (const [path, selector] of [
    ["/about", ".portrait img"], ["/experience", ".trace div"], ["/skills", ".ray"],
    ["/certifications", ".credential"], ["/contact", ".contact-form label"], ["/projects", ".spotlight img"],
    ["/projects/speakmate", ".wave i"], ["/", ".artifact"],
  ]) {
    await page.goto(path)
    await expect(page.locator(selector).first()).not.toHaveCSS("animation-name", "none")
  }
  await page.getByRole("button", { name: "Reduce motion" }).click()
  await page.reload()
  await expect(page.locator(".artifact").first()).toHaveCSS("animation-name", "none")
  await page.getByRole("button", { name: "Reduce motion" }).click()
  await expect(page.locator(".artifact").first()).toHaveCSS("animation-name", "assemble")
})


test("tour, viewing modes, network and portfolio answers", async ({page})=>{
  await page.goto("/")
  await page.getByRole("button",{ name:"Take a tour" }).click()
  await page.getByRole("button",{name:"Next",exact:true}).click()
  await expect(page.getByRole("dialog")).toContainText("SpeakMate AI")
  await page.keyboard.press("Escape")
  await page.getByLabel("Viewing mode, Professional").click()
  await page.getByRole("dialog").getByRole("button",{name:/Engineer/}).click()
  await page.getByText("Skills",{exact:true}).click()
  await expect(page.locator(".react-flow__node")).toHaveCount(10)
  await page.getByLabel("Explore technology").selectOption({label:"MySQL"})
  await expect(page.locator(".map-detail")).toContainText("Attendify")
  await page.getByLabel("Ask DA").click()
  await page.getByText("Spring Boot experience").click()
  await expect(page.locator(".messages")).toContainText("HireOrbit")
  await page.keyboard.press("Escape")
  await page.goto("/projects/speakmate")
  await expect(page.locator(".architecture")).toBeVisible()
})
test("lab handles a sample and validates input", async ({page, request})=>{
  await page.goto("/lab")
  await page.getByRole("combobox").selectOption("REACT")
  await page.getByRole("button",{name:"Send request"}).click()
  await expect(page.locator(".terminal")).toContainText("APPLIED",{timeout:12000})
  await expect(page.locator(".terminal")).toContainText('"retained": false')
  await page.getByRole("button",{name:"Next step"}).click()
  await expect(page.locator(".step-copy h2")).toHaveText("HTTP")
  expect((await request.post("/api/lab",{data:{role:"other"}})).status()).toBe(400)
})
