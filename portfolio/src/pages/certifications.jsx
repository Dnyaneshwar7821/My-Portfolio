import { useState } from "react"
import { Award, Braces, CodeXml, ArrowUpRight, Layers3 } from "lucide-react"
import Link from "next/link"
import { certificates, person } from "../data/profile"
import { PageHeading, NextPage, Dialog } from "../components/Common"

const topics = [
  [Layers3, "Full stack", "backend", "#b49aff"],
  [CodeXml, "Software engineering", "tools", "#75f3d0"],
  [Braces, "Java", "languages", "#ffbf84"],
]

export default function Certifications() {
  const [active, setActive] = useState(0)
  const [title, issuer] = certificates[active]
  const [Icon, topic, area, hue] = topics[active]
  const [show,setShow]=useState(false)
  return <div className="wrap subpage">
    <PageHeading label="Learning">Certifications</PageHeading>
    <div className="credentials">
      <div className="awards" role="group" aria-label="Choose a certification">
        {certificates.map(([label, school], i) =>
          <button key={label} aria-pressed={active === i} onClick={() => setActive(i)}>
            <Award /><span>{label}<small>{school} · 2026</small></span>
          </button>)}
      </div>
      <section aria-live="polite">
        <div className="credential" key={title} style={{ "--ink": hue }}>
          <div className="seal"><Icon size={36} /></div>
          <p>{issuer} · 2026</p>
          <h2>{title}</h2>
          <strong>{person.name}</strong>
        </div>
        <div className="credential-tools"><button className="text-link" onClick={()=>setShow(true)}>View details</button>
        <Link className="text-link" href={"/skills?area=" + area}>{topic} skills <ArrowUpRight size={17} /></Link></div>
      </section>
    </div>
    {show && <Dialog title="Credential details" close={()=>setShow(false)}>
      <div className="credential-summary">
        <p className="kicker">{issuer} · 2026</p>
        <h2>{title}</h2><p>{person.name}</p>
        <p>{[
          "In HireOrbit, I connected a React dashboard to Spring Boot services and a MySQL database.",
          "In SprintBoard, I used shared state and role-based filters to present different views of one task list.",
          "In Attendify, Java entities map a class register to a set of students and to its subject and faculty member.",
        ][active]}</p>
        <Link href={"/projects/"+["hireorbit","sprintboard","attendify"][active]+"?view=developer#example"} className="text-link">See practical application ↗</Link>
      </div>
    </Dialog>}
    <NextPage to="/contact">Contact</NextPage>
  </div>
}
