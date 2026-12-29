import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react"
import LocalTime from "./LocalTime"
import { PageHeading, Socials } from "./Common"
import { person } from "../data/profile"

const Globe = dynamic(()=>import("./Globe"),{ssr:false})
const enabled = process.env.NEXT_PUBLIC_CONTACT_DELIVERY === "true"

export default function Contact() {
  const [status, setStatus] = useState("")
  const [copy, setCopy] = useState("")
  const [delivery, setDelivery] = useState(false)
  const [draft,setDraft] = useState("")
  useEffect(()=>{
    if(!enabled)return
    const controller=new AbortController()
    fetch("/api/contact",{signal:controller.signal}).then(res=>res.json()).then(info=>setDelivery(info.ready===true)).catch(()=>{})
    return ()=>controller.abort()
  },[])
  async function copyDraft(){
    try {
      await navigator.clipboard.writeText(draft)
      setStatus("Message copied. Paste it into your email app.")
    } catch { setStatus("Select your text in the message field to copy it.") }
  }
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopy("Email copied")
    } catch { setCopy("Select the email address to copy it.") }
    setTimeout(() => setCopy(""), 3000)
  }

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    if (!data.name.trim() || !data.message.trim()) return setStatus("Please include your name and message.")
    const body = data.message.trim() + "\n\n" + data.name.trim() + "\n" + data.email.trim()
    setDraft((data.subject || "Portfolio enquiry") + "\n\n" + body)
    if (!delivery) {
      window.location.href = "mailto:" + person.email + "?subject=" + encodeURIComponent(data.subject || "Portfolio enquiry") + "&body=" + encodeURIComponent(body)
      setStatus("Finish sending in your email app. If it didn’t open, you can copy my address.")
      return
    }
    setStatus("Sending…")
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
        signal: AbortSignal.timeout(12000),
      })
      if (!response.ok || !(await response.json()).sent) throw new Error("Unavailable")
      form.reset()
      setDraft("")
      setStatus("Thanks for getting in touch. Your message was sent.")
    } catch {
      setStatus("Couldn’t send your message. Please email me directly.")
    }
  }

  return <section className="subpage contact">
    <div className="wrap contact-grid">
      <div>
        <PageHeading label="Contact">Let’s talk</PageHeading>
        <p>Looking for a Java developer, or curious about a project? I’d love to hear from you.</p>
        <div className="email-row">
          <a href={"mailto:" + person.email}>{person.email}</a>
          <button className="icon-button" onClick={copyEmail} aria-label="Copy email address">{copy === "Email copied" ? <Check /> : <Copy />}</button>
        </div>
        <small role="status">{copy}</small>
        <div className="connections"><Socials /><LocalTime /></div>
        <Globe/>
      </div>
      <form className="contact-form" onSubmit={submit} onInput={()=>{if(status!=="Sending…"){setDraft("");setStatus("")}}}>
        <label>Name<input name="name" autoComplete="name" required maxLength={90} placeholder="Your name" /></label>
        <label>Email<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
        <label className="full">Subject<input name="subject" maxLength={120} placeholder="What’s on your mind?" /></label>
        <label className="full">Message<textarea required name="message" rows={4} maxLength={delivery ? 3500 : 850} placeholder="Tell me a little about it…" /></label>
        <input hidden name="website" autoComplete="off" tabIndex={-1} />
        <button className="button primary" disabled={status === "Sending…"}>{delivery ? "Send message" : "Open email draft"}{delivery ? <ArrowUpRight size={18} /> : <Mail size={18} />}</button>
        <small role="status">{status || (!delivery && "Opens your email app to send.")}</small>
        {draft && status!=="Sending…" && <div className="full actions">
          <button className="text-link" type="button" onClick={copyDraft}><Copy size={16}/> Copy message</button>
          <a className="text-link" href={"mailto:"+person.email}>Email directly <ArrowUpRight size={16}/></a>
        </div>}
      </form>
    </div>
  </section>
}
