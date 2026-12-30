import {test,expect} from "@playwright/test"
import projects from "../src/data/Projects.js"

test("contact and project links remain reachable on short screens",async({page})=>{
  await page.goto("/")
  await page.evaluate(()=>document.fonts.ready)
  for(const [width,height] of [[1280,768],[1440,840],[390,844],[320,640]]){
    await page.setViewportSize({width,height})
    await page.getByRole("link",{name:"All projects"}).click({trial:true})
    const button=await page.getByRole("button",{name:"Ask DA"}).boundingBox()
    expect(button.y+button.height).toBeLessThanOrEqual(82)
    if(width===390){
      await page.evaluate(()=>window.scrollTo(0,0))
      await expect(page.locator(".project-card h3").first()).toBeInViewport()
    }
  }
})

test("gallery, keyboard navigation and carousel always agree",async({page})=>{
  await page.goto("/projects")
  await page.getByLabel("Next project",{exact:true}).click()
  for(const filter of ["Mobile","Frontend","AI","Full stack","All"]){
    await page.getByRole("button",{name:filter,exact:true}).click()
    const filtered=projects.filter(p=>filter==="All" || p.filters.includes(filter))
    await expect(page.locator(".project-card")).toHaveCount(filtered.length)
    await expect(page.locator(".spotlight h2")).toHaveText(filtered[0].title)
    if(filtered.length===1){
      await expect(page.getByLabel("Next project",{exact:true})).toHaveCount(0)
    }else{
      await page.getByLabel("Next project",{exact:true}).click()
      await expect(page.locator(".spotlight h2")).toHaveText(filtered[1].title)
    }
  }
})

test("a lesson and its offline state survive architecture inspection",async({page})=>{
  await page.goto("/projects/speakmate")
  await page.getByText("Try offline lesson").click()
  await page.getByText("I’d like a coffee, please.").click()
  await page.getByText("See inside",{exact:true}).click()
  await expect(page.locator(".step")).toContainText("rule-based")
  await page.getByText("Back to the demo").click()
  await expect(page.getByRole("status")).toContainText("That’s right")
  await expect(page.getByText("Try offline lesson")).toHaveAttribute("aria-pressed","true")
})

test("an interview triggers the service step without losing the sample",async({page})=>{
  await page.goto("/projects/hireorbit")
  await page.getByText("Record interview",{exact:true}).click()
  await expect(page.locator(".stats")).toContainText("2 Interview")
  await page.getByText("See inside",{exact:true}).click()
  await expect(page.locator(".step")).toContainText("ownership")
  await expect(page.getByText("Ownership tests")).toHaveAttribute("href",/SecurityOwnershipTests.java$/)
  await page.getByText("Back to the demo").click()
  await expect(page.locator(".stats")).toContainText("2 Interview")
})

test("archive experiment and contributor roles show their effect",async({page})=>{
  await page.goto("/projects/attendify")
  await page.getByText("View report").click()
  await page.getByText("Archive Aarav",{exact:true}).click()
  await expect(page.locator(".archive")).toContainText("4 active")
  await expect(page.locator(".report")).toContainText("Aarav, Neha")
  await page.goto("/projects/sprintboard")
  await page.getByLabel("Move Write API tests").selectOption({label:"Done"})
  await page.getByText("Contributor · My tasks").click()
  await expect(page.getByLabel("Move Review pull request")).toHaveCount(0)
  await expect(page.getByRole("status")).toContainText("2 / 2")
  await page.getByText("Manager · Team").click()
  await expect(page.getByRole("status")).toContainText("2 / 3")
})

test("project-specific answers include follow-ups and source links",async({page})=>{
  await page.goto("/")
  await page.getByLabel("Ask DA").click()
  const ask=async(q,expected)=>{
    await page.getByLabel("Question",{exact:true}).fill(q)
    await page.getByLabel("Send question").click()
    await expect(page.locator(".messages div").last()).toContainText(expected)
  }
  await ask("What database does HireOrbit use?","MySQL")
  await ask("What was your role in it?","Spring Boot")
  await ask("View its source","View source")
  await expect(page.locator(".messages a").last()).toHaveAttribute("href",projects[1].github)
  await ask("Where can I contact you?","Pune")
  await ask("Where can I see your code on GitHub?","My GitHub")
  await ask("What is your experience with React?","React Native")
  await ask("What database does SpeakMate AI use?","PostgreSQL")
  await ask("What if it fails?","rule")
  await ask("Show me its source","team project")
  await ask("What does SprintBoard use for storage?","local storage")
  await ask("What database does Attendify use?","MySQL")
})

test("lab rejects a bad role then handles a valid request",async({page})=>{
  await page.goto("/lab?scenario=invalid")
  await expect(page.getByText("Invalid role",{exact:true})).toHaveAttribute("aria-pressed","true")
  await page.getByText("Send request",{exact:true}).click()
  await expect(page.locator(".terminal")).toContainText("400 Bad Request")
  await page.getByText("Valid application",{exact:true}).click()
  await expect(page.getByRole("combobox")).toBeVisible()
  await page.getByText("Send request",{exact:true}).click()
  await expect(page.locator(".terminal")).toContainText("APPLIED",{timeout:12000})
})

test("the technical view can open directly at a chosen step",async({page})=>{
  await page.goto("/projects/attendify?view=developer&step=4#example")
  await expect(page.locator(".flow [aria-pressed=true]")).toContainText("Report")
  await expect(page.locator(".step")).toContainText("join table")
  await expect(page.locator(".architecture")).toBeInViewport()
})
