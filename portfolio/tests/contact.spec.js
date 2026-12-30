import { test, expect } from "@playwright/test"
import contact from "../api/contact.js"
import { person } from "../src/data/profile.js"

test("contact endpoint validates input and uses only the configured inbox", async () => {
  const original = globalThis.fetch
  const previous = process.env
  const res = {
    status(code) { this.code = code; return this },
    end() {}, json(value) { this.payload = value },
  }
  const req = {
    method: "POST", headers: { "content-type": "application/json" },
    body: { name: "Test", email: "invalid", subject: "A role", message: "Example" },
  }
  try {
    process.env = { ...previous, RESEND_API_KEY: "test", CONTACT_FROM: "test@example.com" }
    let sent
    globalThis.fetch = async (_, options) => {
      sent = JSON.parse(options.body)
      return { ok: true }
    }
    await contact(req, res)
    expect(res.code).toBe(400)
    req.body.email = "example@example.com"
    req.body.website = "bot"
    await contact(req, res)
    expect(res.code).toBe(400)
    expect(sent).toBeUndefined()
    req.body.website = ""
    await contact(req, res)
    expect(sent.to).toEqual([person.email])
    expect(sent.reply_to).toBe(req.body.email)
    expect(res.payload.sent).toBe(true)
  } finally {
    globalThis.fetch = original
    process.env = previous
  }
})
