import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, Download, Printer } from "lucide-react"
import { person, certificates, education, github } from "../data/profile"
import projects from "../data/Projects"
import { useStudio } from "../store"

export default function Resume(){
  const mode=useStudio(s=>s.mode)
  const [view,choose]=useState(null)
  const technical=view===null ? mode==="Engineer" : view
  return <div className="wrap subpage cv">
    <div className="study-tools">
      <div className="switches" role="group" aria-label="Résumé view">
        <button onClick={()=>choose(false)} aria-pressed={!technical}>Professional</button>
        <button onClick={()=>choose(true)} aria-pressed={technical}>Technical</button>
      </div>
      <div className="actions">
        <button className="icon-button" aria-label="Print résumé" onClick={()=>window.print()}><Printer/></button>
        <a className="button primary" download={person.download} href={person.resume}>Download PDF <Download size={17}/></a>
      </div>
    </div>
    <article>
      <div className="cv-title">
        <div><h1>{person.name}</h1><p>{person.role} · {person.location}</p>
          <div className="cv-links"><a href={"mailto:"+person.email}>{person.email}</a><a href={github}>GitHub ↗</a><a href={person.linkedin}>LinkedIn ↗</a></div>
        </div>
        <Image src="/portrait.webp" width="98" height="120" alt=""/>
      </div>
      <section><h2>Experience</h2><div>
        <h3>Software Developer Intern · RSL Solution</h3><p className="meta">Jun – Dec 2026 · Pune</p>
        <p>I built web and mobile learning tools and Spring Boot APIs for SpeakMate AI, improved chatbot conversations and tested multilingual replies on WhatsApp and the web.</p>
        {technical && <p>I worked with JWT-based school and role checks, Groq model fallback, Python debugging and API tests in Postman and pytest.</p>}
        <Link href="/experience" className="text-link">Internship details <ArrowUpRight size={16}/></Link>
      </div></section>
      <section><h2>Toolkit</h2><p>Java 8 & 17, Spring Boot, Spring Security, React, React Native, TypeScript, Python, MySQL, PostgreSQL, Docker, Git, Postman</p></section>
      <section><h2>Projects</h2><div key={String(technical)}>
        {projects.map(p=><div className="cv-project" key={p.id}><Link className="text-link" href={"/projects/"+p.id+(technical?"?view=developer":"?view=overview")}>{p.title} <ArrowUpRight size={16}/></Link>
          <p>{technical ? p.tech.join(" · ") : p.contribution}</p>
          {technical && <p>{p.contribution} {p.source && <a className="accent" href={p.github+"/blob/main/"+p.source[0][1]} target="_blank" rel="noreferrer">Source ↗</a>}</p>}
        </div>)}
      </div></section>
      <section><h2>Education</h2><div>{education.map(([degree,school,year,result])=><p key={degree}><b>{degree}</b> · {school} · {year} · {result}</p>)}</div></section>
      <section><h2>Certifications</h2><div>{certificates.map(([name,school])=><p key={name}>{name} · {school} · 2026</p>)}</div></section>
    </article>
  </div>
}
