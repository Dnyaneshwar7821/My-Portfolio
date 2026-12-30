/* Vercel Node function. Only the configured site inbox can receive messages. */
import { person } from "../src/data/profile.js"

export default async function contact(req, res) {
  const { RESEND_API_KEY, CONTACT_FROM } = process.env
  if (req.method === "GET") {
    res.setHeader("Cache-Control", "no-store")
    return res.json({ ready: Boolean(RESEND_API_KEY && CONTACT_FROM) })
  }
  if (req.method !== "POST") return res.status(405).end()
  if (!RESEND_API_KEY || !CONTACT_FROM) return res.status(503).end()
  if (!req.headers["content-type"]?.startsWith("application/json")) return res.status(415).end()
  const limits = { name: 90, email: 254, subject: 120, message: 3500 }
  if (Object.entries(limits).some(([field, max]) =>
    typeof req.body?.[field] !== "string" || req.body[field].length > max)) return res.status(400).end()
  const { name, email, subject, message, website } = req.body
  if (website || !name.trim() || !message.trim() || /[\r\n]/.test(subject) ||
      !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) return res.status(400).end()
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM, to: [person.email], reply_to: email,
        subject: "Portfolio · " + (subject.trim() || "New enquiry"),
        text: name + " <" + email + ">\n\n" + message,
      }),
      signal: AbortSignal.timeout(9000),
    })
    if (result.ok) return res.status(200).json({ sent: true })
  } catch { /* Do not expose the provider response or credentials. */ }
  return res.status(502).end()
}
